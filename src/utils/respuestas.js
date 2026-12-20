export const pendiente = (res) =>
  res.status(501).json({ ok: false, message: "Pendiente de implementación" });

export const errorServidor = (res, error) =>
  res.status(500).json({ ok: false, message: error.message });

export const errorValidacion = (res, message) =>
  res.status(400).json({
    ok: false,
    message,
  });

export const errorServicioExterno = (res, message) =>
  res.status(502).json({
    ok: false,
    message,
  });