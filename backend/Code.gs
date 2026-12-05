const ORDERS_SHEET_NAME = "Pedidos";
const ORDER_HEADERS = [
  "Fecha y hora",
  "ID del pedido",
  "Nombre",
  "Apellido",
  "Teléfono",
  "Dirección",
  "Barrio",
  "Departamento",
  "Municipio",
  "Información complementaria",
  "Método de pago",
  "Medio de pago",
  "Productos",
  "Tallas",
  "Cantidades",
  "Detalle de productos (JSON)",
  "Subtotal (COP)",
  "Costo de envío (COP)",
  "Total con envío (COP)"
];

function setupOrdersSheet() {
  const properties = PropertiesService.getScriptProperties();
  let spreadsheetId = properties.getProperty("ORDERS_SPREADSHEET_ID");
  const spreadsheet = spreadsheetId
    ? SpreadsheetApp.openById(spreadsheetId)
    : SpreadsheetApp.create("Pedidos Drill Co.");
  spreadsheetId = spreadsheet.getId();
  properties.setProperty("ORDERS_SPREADSHEET_ID", spreadsheetId);

  let sheet = spreadsheet.getSheetByName(ORDERS_SHEET_NAME);
  if (!sheet) {
    const defaultSheet = spreadsheet.getSheets().find((candidate) => candidate.getLastRow() === 0);
    sheet = defaultSheet || spreadsheet.insertSheet();
    sheet.setName(ORDERS_SHEET_NAME);
  }

  const existingHeaders = sheet.getRange(1, 1, 1, ORDER_HEADERS.length).getDisplayValues()[0];
  if (existingHeaders.every((value) => !value)) {
    sheet.getRange(1, 1, 1, ORDER_HEADERS.length).setValues([ORDER_HEADERS]);
  } else {
    const oldHeaders = [
      "Fecha y hora",
      "ID del pedido",
      "Nombre",
      "Apellido",
      "Teléfono",
      "Dirección",
      "Barrio",
      "Departamento",
      "Municipio",
      "Información complementaria",
      "Método de pago",
      "Medio de pago",
      "Productos",
      "Tallas",
      "Cantidades",
      "Detalle de productos (JSON)",
      "Total (COP)"
    ];
    const currentHeaders = sheet.getRange(1, 1, 1, Math.max(sheet.getLastColumn(), oldHeaders.length)).getDisplayValues()[0];
    if (oldHeaders.every((header, index) => currentHeaders[index] === header)) {
      sheet.insertColumnsAfter(17, 2);
      sheet.getRange(1, 1, 1, ORDER_HEADERS.length).setValues([ORDER_HEADERS]);
      if (sheet.getLastRow() > 1) {
        const oldSubtotals = sheet.getRange(2, 17, sheet.getLastRow() - 1, 1).getValues();
        sheet.getRange(2, 17, oldSubtotals.length, 1).setValues(oldSubtotals);
        sheet.getRange(2, 18, oldSubtotals.length, 1).setValue(0);
        sheet.getRange(2, 19, oldSubtotals.length, 1).setValues(oldSubtotals);
      }
    } else if (ORDER_HEADERS.some((header, index) => currentHeaders[index] !== header)) {
      throw new Error(`La hoja "${ORDERS_SHEET_NAME}" ya existe y sus encabezados no coinciden.`);
    }
  }

  sheet.setFrozenRows(1);
  sheet.getRange(1, 1, 1, ORDER_HEADERS.length).setFontWeight("bold").setBackground("#202020").setFontColor("#ffffff");
  sheet.getRange("A:A").setNumberFormat("dd/MM/yyyy HH:mm:ss");
  sheet.getRange("Q:S").setNumberFormat('"$"#,##0');
  sheet.setColumnWidths(1, ORDER_HEADERS.length, 150);
  sheet.setColumnWidth(6, 240);
  sheet.setColumnWidth(8, 240);
  sheet.setColumnWidth(13, 300);
  sheet.setColumnWidth(16, 420);

  console.log(`Hoja lista: ${spreadsheet.getUrl()}`);
  return spreadsheet.getUrl();
}

function doPost(event) {
  let requestId = "";
  try {
    requestId = String(event.parameter.requestId || "");
    if (!/^[a-f0-9-]{36}$/i.test(requestId)) throw new Error("Solicitud inválida.");
    const order = JSON.parse(event.parameter.payload || "{}");
    validateOrder_(order, requestId);

    const spreadsheetId = PropertiesService.getScriptProperties().getProperty("ORDERS_SPREADSHEET_ID");
    if (!spreadsheetId) throw new Error("La hoja no está configurada. Ejecuta setupOrdersSheet primero.");
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
      const sheet = spreadsheet.getSheetByName(ORDERS_SHEET_NAME);
      if (!sheet) throw new Error("No se encontró la pestaña de pedidos.");
      const lastRow = sheet.getLastRow();
      if (lastRow > 1) {
        const existing = sheet.getRange(2, 2, lastRow - 1, 1)
          .createTextFinder(requestId)
          .matchEntireCell(true)
          .findNext();
        if (existing) return responseHtml_({ requestId, ok: true });
      }
      sheet.getRange(sheet.getLastRow() + 1, 1, order.items.length, ORDER_HEADERS.length)
        .setValues(orderToRows_(order));
    } finally {
      lock.releaseLock();
    }
    return responseHtml_({ requestId, ok: true });
  } catch (error) {
    console.error(error);
    return responseHtml_({
      requestId,
      ok: false,
      message: error.message || "No se pudo guardar el pedido."
    });
  }
}

function validateOrder_(order, requestId) {
  if (!order || order.orderId !== requestId || !order.customer || !Array.isArray(order.items) || order.items.length < 1 || order.items.length > 30) {
    throw new Error("El pedido está incompleto.");
  }
  const customer = order.customer;
  ["firstName", "lastName", "phone", "address", "neighborhood"].forEach((key) => {
    if (typeof customer[key] !== "string" || !customer[key].trim() || customer[key].length > 200) {
      throw new Error("Revisa los datos obligatorios del comprador.");
    }
  });
  ["department", "municipality"].forEach((key) => {
    if (typeof customer[key] !== "string" || !customer[key].trim() || customer[key].length > 200) {
      throw new Error("Selecciona el departamento y municipio de entrega.");
    }
  });
  if (customer.additionalInfo != null && (typeof customer.additionalInfo !== "string" || customer.additionalInfo.length > 500)) {
    throw new Error("La información complementaria no es válida.");
  }
  if (customer.phone.replace(/\D/g, "").length < 7 || customer.phone.replace(/\D/g, "").length > 15) {
    throw new Error("El teléfono no es válido.");
  }

  const paymentIsOnline = order.paymentMethod === "linea";
  if (!paymentIsOnline && order.paymentMethod !== "contraentrega") throw new Error("El método de pago no es válido.");
  if (customer.department !== "Bogotá D. C." && order.paymentMethod === "contraentrega") {
    throw new Error("El pago contraentrega solo está disponible en Bogotá D. C.");
  }
  const allowedMediums = ["Nequi", "Bre-B", "Daviplata", "Wompi"];
  if (paymentIsOnline ? !allowedMediums.includes(order.paymentMedium) : order.paymentMedium !== "No aplica") {
    throw new Error("El medio de pago no es válido.");
  }

  const computedTotal = order.items.reduce((sum, item) => {
    if (!item || ["id", "name", "size"].some((key) => typeof item[key] !== "string" || !item[key].trim() || item[key].length > 200)) {
      throw new Error("Hay un producto con datos inválidos.");
    }
    if (item.category != null && !["drill", "cargo"].includes(item.category)) {
      throw new Error("La clase del pantalón no es válida.");
    }
    if (typeof item.color !== "string" || item.color.length > 100) throw new Error("El color no es válido.");
    if (!Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 99) throw new Error("La cantidad no es válida.");
    if (!Number.isSafeInteger(item.unitPrice) || item.unitPrice < 1 || item.unitPrice > 100000000) throw new Error("El precio no es válido.");
    return sum + item.quantity * item.unitPrice;
  }, 0);
  if (!Number.isSafeInteger(order.total) || order.total !== computedTotal) throw new Error("El total del pedido no coincide con sus productos.");
  const shippingCosts = {
    "Bogotá D. C.": 0, "Cundinamarca": 15000, "Boyacá": 15000, "Meta": 15000, "Tolima": 15000,
    "Caldas": 20000, "Huila": 20000, "Quindío": 20000, "Risaralda": 20000, "Santander": 20000,
    "Valle del Cauca": 20000, "Antioquia": 20000, "Atlántico": 20000, "Bolívar": 20000,
    "Magdalena": 20000, "Norte de Santander": 20000, "Cauca": 25000, "Cesar": 25000,
    "Córdoba": 25000, "Sucre": 25000, "Casanare": 25000, "La Guajira": 25000, "Nariño": 25000,
    "Caquetá": 25000, "Putumayo": 30000, "Arauca": 30000, "Chocó": 30000, "Guaviare": 30000,
    "Amazonas": 56000, "Guainía": 56000, "Vichada": 56000,
    "San Andrés y Providencia": 59000, "Vaupés": 59000
  };
  const shippingCost = shippingCosts[customer.department];
  if (shippingCost == null) throw new Error("El departamento de envío no es válido.");
  if (!Number.isSafeInteger(order.shippingCost) || order.shippingCost !== shippingCost) throw new Error("El costo de envío no coincide.");
  if (!Number.isSafeInteger(order.grandTotal) || order.grandTotal !== computedTotal + shippingCost) throw new Error("El total con envío no es válido.");
}

function orderToRows_(order) {
  const customer = order.customer;
  const paymentMethod = order.paymentMethod === "linea" ? "Pago en línea" : "Pago contraentrega";
  const categoryLabels = { drill: "Drill", cargo: "Cargo" };
  return order.items.map((item) => {
    const product = `${categoryLabels[item.category] || "Clase no especificada"} - ${item.name} (${item.color || "Sin color"})`;
    const detail = {
      id: item.id,
      name: item.name,
      category: item.category || "",
      color: item.color,
      size: item.size,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
      subtotal: item.quantity * item.unitPrice
    };

    return [
      new Date(),
      order.orderId,
      safeCell_(customer.firstName),
      safeCell_(customer.lastName),
      safeCell_(customer.phone),
      safeCell_(customer.address),
      safeCell_(customer.neighborhood),
      safeCell_(customer.department),
      safeCell_(customer.municipality),
      safeCell_(customer.additionalInfo || ""),
      paymentMethod,
      order.paymentMedium,
      safeCell_(product),
      safeCell_(item.size),
      item.quantity,
      safeCell_(JSON.stringify(detail)),
      order.total,
      order.shippingCost,
      order.grandTotal
    ];
  });
}

function safeCell_(value) {
  const text = String(value);
  return /^[=+@\-\t\r]/.test(text) ? `'${text}` : text;
}

function responseHtml_(result) {
  const message = JSON.stringify(result).replace(/</g, "\\u003c");
  return HtmlService.createHtmlOutput(
    `<script>window.top.postMessage(${message}, "*");</script><p>Respuesta recibida. Puedes cerrar esta ventana.</p>`
  ).setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}