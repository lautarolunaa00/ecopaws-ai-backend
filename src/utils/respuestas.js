export const pendiente = (res) =>
  res.status(501).json({ ok: false, message: "Pendiente de implementación" });

export const errorServidor = (res, error) =>
  res.status(500).json({ ok: false, message: error.message });
