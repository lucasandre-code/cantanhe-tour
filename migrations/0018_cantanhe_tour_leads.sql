CREATE TABLE IF NOT EXISTS cantanhe_tour_leads (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  session_id   TEXT    NOT NULL DEFAULT '',
  raw_nome     TEXT    NOT NULL DEFAULT '',
  raw_telefone TEXT    NOT NULL DEFAULT '',
  pessoas      TEXT    NOT NULL DEFAULT '',
  data_viagem  TEXT    NOT NULL DEFAULT '',
  origem       TEXT    NOT NULL DEFAULT '',
  created_at   INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_ctl_session ON cantanhe_tour_leads(session_id);
CREATE INDEX IF NOT EXISTS idx_ctl_created ON cantanhe_tour_leads(created_at);
