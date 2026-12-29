const DB=require('better-sqlite3'),fs=require('fs'),path=require('path');let db;
function getDb(){if(db)return db;const f=process.env.DB_PATH||'./data/joy.sqlite';fs.mkdirSync(path.dirname(path.resolve(f)),{recursive:true});db=new DB(f);db.pragma('journal_mode=WAL');db.exec(`
CREATE TABLE IF NOT EXISTS settings(email TEXT PRIMARY KEY,balance REAL DEFAULT 0,risk REAL DEFAULT 2,daily_loss REAL DEFAULT 4);
CREATE TABLE IF NOT EXISTS messages(id INTEGER PRIMARY KEY,email TEXT,conversation TEXT,role TEXT,content TEXT,at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS trades(id INTEGER PRIMARY KEY,email TEXT,symbol TEXT,side TEXT,entry REAL,lot REAL,sl REAL,tp REAL,current REAL,pnl REAL,status TEXT DEFAULT 'OPEN',at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS specs(email TEXT,symbol TEXT,contract REAL,tick_size REAL,tick_value REAL,min_lot REAL,lot_step REAL,source TEXT,PRIMARY KEY(email,symbol));
CREATE TABLE IF NOT EXISTS signals(id INTEGER PRIMARY KEY,email TEXT,symbol TEXT,decision TEXT,payload TEXT,followed INTEGER,outcome TEXT,pnl REAL,analysis TEXT,at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS strategies(id INTEGER PRIMARY KEY,email TEXT,version INTEGER,config TEXT,backtest TEXT,active INTEGER DEFAULT 0,approved TEXT);
CREATE TABLE IF NOT EXISTS alerts(id INTEGER PRIMARY KEY,email TEXT,kind TEXT,symbol TEXT,message TEXT,at TEXT DEFAULT CURRENT_TIMESTAMP,read_at TEXT);
`);return db;}module.exports={getDb};
