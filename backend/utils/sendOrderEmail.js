import nodemailer from "nodemailer";

const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const getTransporter = () => {
  const port = Number(process.env.SMTP_PORT) || 465;
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port,
    secure: port === 465,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

const buildHtml = (order, heading, intro, note = "") => {
  const symbol = process.env.CURRENCY_SYMBOL || "$";
  const address = order.address || {};
  const items = order.items || [];

  const rows = items
    .map(
      (item) => `
        <tr>
          <td style="padding:8px;border-bottom:1px solid #eee;">${escapeHtml(item.name)}</td>
          <td style="padding:8px;border-bottom:1px solid #eee;text-align:center;">${escapeHtml(item.quantity)}</td>
          <td style="padding:8px;border-bottom:1px solid #eee;text-align:right;">${symbol}${escapeHtml(item.new_price)}</td>
        </tr>`
    )
    .join("");

  const paymentStatus = order.payment ? "Paid" : "Pay on delivery";

  return `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;color:#333;">
      <h2>${escapeHtml(heading)}</h2>
      <p>${escapeHtml(intro)}</p>
      <p><b>Order ID:</b> ${escapeHtml(order._id)}</p>
      <p><b>Payment method:</b> ${escapeHtml(order.paymentMethod)}</p>
      <p><b>Payment status:</b> ${paymentStatus}</p>
      <p><b>Date:</b> ${new Date(order.date).toLocaleString()}</p>

      <h3>Items</h3>
      <table style="width:100%;border-collapse:collapse;">
        <thead>
          <tr>
            <th style="padding:8px;text-align:left;border-bottom:2px solid #ddd;">Product</th>
            <th style="padding:8px;text-align:center;border-bottom:2px solid #ddd;">Qty</th>
            <th style="padding:8px;text-align:right;border-bottom:2px solid #ddd;">Price</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
      <p style="text-align:right;font-size:16px;"><b>Total: ${symbol}${escapeHtml(order.amount)}</b></p>
      ${note ? `<p style="text-align:right;font-size:13px;color:#ff0000;">${escapeHtml(note)}</p>` : ""}

      <h3>Customer</h3>
      <p>
        ${escapeHtml(address.firstName)} ${escapeHtml(address.lastName)}<br/>
        ${escapeHtml(address.email)}<br/>
        ${escapeHtml(address.phone)}
      </p>

      <h3>Delivery address</h3>
      <p>
        ${escapeHtml(address.street)}<br/>
        ${escapeHtml(address.city)}, ${escapeHtml(address.town)}<br/>
        ${escapeHtml(address.country)} ${escapeHtml(address.zipcode)}
      </p>
    </div>
  `;
};

const sendOrderEmail = async (order) => {
  const transporter = getTransporter();
  const address = order.address || {};
  const from = `"Store Orders" <${process.env.EMAIL_USER}>`;

  const emails = [];

  if (process.env.VENDOR_EMAIL) {
    emails.push(
      transporter.sendMail({
        from,
        to: process.env.VENDOR_EMAIL,
        replyTo: address.email || undefined,
        subject: `New Order ${order._id} (${order.paymentMethod})`,
        html: buildHtml(order, "New Order Received", "A customer has placed the following order."),
      })
    );
  }

  if (address.email) {
    emails.push(
      transporter.sendMail({
        from,
        to: address.email,
        replyTo: process.env.VENDOR_EMAIL || undefined,
        subject: `Your order confirmation (${order._id})`,
        html: buildHtml(
          order,
          "Thank you for your order",
          "We have received your order and will process it shortly. Here are your order details.",
          "*Delivery fee will be sent to your number shortly"
        ),
      })
    );
  }

  const results = await Promise.allSettled(emails);

  results.forEach((result) => {
    if (result.status === "rejected") {
      console.log("Email error:", result.reason?.message || result.reason);
    }
  });
};

export default sendOrderEmail;
