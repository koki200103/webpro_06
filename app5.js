"use strict";

const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

let station = [
  { id:1, code:"JE01", name:"東京駅"},
  { id:2, code:"JE07", name:"舞浜駅"},
  { id:3, code:"JE12", name:"新習志野駅"},
  { id:4, code:"JE13", name:"幕張豊砂駅"},
  { id:5, code:"JE14", name:"海浜幕張駅"},
  { id:6, code:"JE05", name:"新浦安駅"},
];

let station2 = [
  { id:1, code:"JE01", name:"東京駅", change:"総武本線，中央線，etc", passengers:403831, distance:0 },
  { id:2, code:"JE02", name:"八丁堀駅", change:"日比谷線", passengers:31071, distance:1.2 },
  { id:3, code:"JE05", name:"新木場駅", change:"有楽町線，りんかい線", passengers:67206, distance:7.4 },
  { id:4, code:"JE07", name:"舞浜駅", change:"舞浜リゾートライン", passengers:76156,distance:12.7 },
  { id:5, code:"JE12", name:"新習志野駅", change:"", passengers:11655, distance:28.3 },
  { id:6, code:"JE17", name:"千葉みなと駅", change:"千葉都市モノレール", passengers:16602, distance:39.0 },
  { id:7, code:"JE18", name:"蘇我駅", change:"内房線，外房線", passengers:31328, distance:43.0 },
];

let characters =[
  {name:"ラピ", troop:"カウンターズ", type:"灼熱", weapon:"アサルトライフル", burst:"3", rare:"SR" },
  {name:"アニス", troop:"カウンターズ", type:"鉄甲", weapon:"ロケットランチャー", burst:"2", rare:"SR" },
  {name:"ネオン", troop:"カウンターズ", type:"灼熱", weapon:"ショットガン", burst:"1", rare:"SR" },
  {name:"エマ", troop:"アブソルート", type:"灼熱", weapon:"マシンガン", burst:"1", rare:"SSR" },
  {name:"ウンファ", troop:"アブソルート", type:"灼熱", weapon:"スナイパーライフル", burst:"2", rare:"SSR" },
  {name:"ベスティー", troop:"アブソルート", type:"水冷", weapon:"ロケットランチャー", burst:"3", rare:"SSR" },
  {name:"ラプラス", troop:"メティス", type:"鉄甲", weapon:"ロケットランチャー", burst:"3", rare:"SSR" },
  {name:"マクスウェル", troop:"メティス", type:"鉄甲", weapon:"スナイパーライフル", burst:"3", rare:"SSR" },
  {name:"ドレイク", troop:"メティス", type:"灼熱", weapon:"ショットガン", burst:"3", rare:"SSR" },
  {name:"マリアン", troop:"シルバーガン", type:"水冷", weapon:"サブマシンガン", burst:"1", rare:"SR" }
];

let events =[
  {name:"MARIA-n", startdate:"2026-10-29", enddate:"2026-11-19", mainstory:"0章直前", character:"マリアン", readstatus:"既読", readtime:"4時間"},
  {name:"STAR ANIS", startdate:"2026-04-22", enddate:"2026-05-14", mainstory:"0章前", character:"アニス", readstatus:"未読", readtime:"4時間30分"},
  {name:"GODDESS FALL", startdate:"2025-10-30", enddate:"2025-11-20", mainstory:"42章並列", character:"ナユタ", readstatus:"既読", readtime:"4時間"},
  {name:"UNBREAKABLE SPHERE", startdate:"2025-04-24", enddate:"2025-05-15", mainstory:"35章後", character:"リトルマーメイド", readstatus:"既読", readtime:"3時間"},
  {name:"OLD TALES", startdate:"2024-10-31", enddate:"2024-11-21", mainstory:"100年前", character:"オールドテイルズ部隊", readstatus:"既読", readtime:"3時間"},
  {name:"LAST KINGDOM", startdate:"2024-04-25", enddate:"2024-05-16", mainstory:"26章後", character:"クラウン王国", readstatus:"既読", readtime:"3時間"},
  {name:"RED ASH", startdate:"2023-11-02", enddate:"2023-11-23", mainstory:"100年前", character:"レッドフード", readstatus:"既読", readtime:"2時間30分"},
  {name:"OVER ZONE", startdate:"2023-04-27", enddate:"2023-05-18", mainstory:"100年前", character:"ドロシー", readstatus:"既読", readtime:"2時間"}
];

let bgm =[
  { name:"Call my name, Again", scene:"限定イベント「MARIA-n」中", composer:"Cosmograph", vocal:"あり", addeddate:"2026-11" },
  { name:"Hurricanes", scene:"限定イベント「GODDES FALL」中", composer:"Cosmograph", vocal:"あり", addeddate:"2025-10" },
  { name:"Unbreakable Sphere", scene:"限定イベント「UNBREAKABLE SPHERE」中", composer:"Cosmograph", vocal:"あり", addeddate:"2025-05" },
  { name:"Unbreakable", scene:"限定イベント「OLD TALES」中", composer:"Cosmograph", vocal:"あり", addeddate:"2024-11" },
  { name:"The Clarion Call", scene:"限定イベント「LAST KINGDOM」中", composer:"Cosmograph", vocal:"あり", addeddate:"2024-04" },
  { name:"THE REDHOOD", scene:"限定イベント「RED ASH」中", composer:"Cosmograph", vocal:"あり", addeddate:"2023-11" },
  { name:"SATELLITES", scene:"限定イベント「OVER ZONE」中", composer:"NieN", vocal:"あり", addeddate:"2023-04" },
  { name:"afterglow", scene:"ボス「ミラーコンテナ」戦中", composer:"NieN", vocal:"なし", addeddate:"2024-07" },
];

app.get("/keiyo", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('db1', { data: station });
});

app.get("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('keiyo2', {data: station2} );
});

// Create
app.get("/keiyo2/create", (req, res) => {
  res.redirect('/public/keiyo2_new.html');
});

app.get("/keiyo2/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_detail', {id: number, data: detail} );
});

// Delete
app.get("/keiyo2/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2.splice( req.params.number, 1 );
  res.redirect('/keiyo2' );
});

// Create
app.post("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = station2.length + 1;
  const code = req.body.code;
  const name = req.body.name;
  const change = req.body.change;
  const passengers = req.body.passengers;
  const distance = req.body.distance;
  station2.push( { id: id, code: code, name: name, change: change, passengers: passengers, distance: distance } );
  console.log( station2 );
  res.render('keiyo2', {data: station2} );
});

// Edit
app.get("/keiyo2/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_edit', {id: number, data: detail} );
});

// Update
app.post("/keiyo2/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2[req.params.number].code = req.body.code;
  station2[req.params.number].name = req.body.name;
  station2[req.params.number].change = req.body.change;
  station2[req.params.number].passengers = req.body.passengers;
  station2[req.params.number].distance = req.body.distance;
  console.log( station2 );
  res.redirect('/keiyo2' );
});

app.get("/nikke/characters", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('nikke_characters', {data: characters} );
});

app.get("/nikke/characters/create", (req, res) => {
  res.redirect('/public/nikke_characters_new.html');
});

// Create
app.post("/nikke/characters", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const name = req.body.name;
  const troop = req.body.troop;
  const type = req.body.type;
  const weapon = req.body.weapon;
  const burst = req.body.burst;
  const rare = req.body.rare;
  characters.push( { name: name, troop: troop, type: type, weapon: weapon, burst: burst, rare: rare } );
  console.log( characters );
  res.redirect('/nikke/characters');
});

app.get("/nikke/characters/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = characters[ number ];
  res.render('nikke_characters_detail', {number: number, data: detail} );
});

// Edit
app.get("/nikke/characters/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = characters[ number ];
  res.render('nikke_characters_edit', {number: number, data: detail} );
});

// Update
app.post("/nikke/characters/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  characters[req.params.number].name = req.body.name;
  characters[req.params.number].troop = req.body.troop;
  characters[req.params.number].type = req.body.type;
  characters[req.params.number].weapon = req.body.weapon;
  characters[req.params.number].burst = req.body.burst;
  characters[req.params.number].rare = req.body.rare;
  console.log( characters );
  res.redirect('/nikke/characters/' + req.params.number );
});

app.get("/nikke/characters/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  characters.splice( req.params.number, 1 );
  res.redirect('/nikke/characters' );
});

app.get("/nikke/events", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('nikke_events', {data: events} );
});

app.get("/nikke/events/create", (req, res) => {
  res.redirect('/public/nikke_events_new.html');
});

// Create
app.post("/nikke/events", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const name = req.body.name;
  const startdate = req.body.startdate;
  const enddate = req.body.enddate;
  const mainstory = req.body.mainstory;
  const character = req.body.character;
  const readstatus = req.body.readstatus;
  const readtime = req.body.readtime;
  events.push( { name: name, startdate: startdate, enddate: enddate, mainstory: mainstory, character: character, readstatus: readstatus, readtime: readtime } );
  console.log( events );
  res.redirect('/nikke/events');
});

app.get("/nikke/events/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = events[ number ];
  res.render('nikke_events_detail', {number: number, data: detail} );
});

// Edit
app.get("/nikke/events/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = events[ number ];
  res.render('nikke_events_edit', {number: number, data: detail} );
});

// Update
app.post("/nikke/events/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  events[req.params.number].name = req.body.name;
  events[req.params.number].startdate = req.body.startdate;
  events[req.params.number].enddate = req.body.enddate;
  events[req.params.number].mainstory = req.body.mainstory;
  events[req.params.number].character = req.body.character;
  events[req.params.number].readstatus = req.body.readstatus;
  events[req.params.number].readtime = req.body.readtime;
  console.log( events );
  res.redirect('/nikke/events/' + req.params.number );
});

// Delete
app.get("/nikke/events/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  events.splice( req.params.number, 1 );
  res.redirect('/nikke/events' );
});

app.get("/nikke/bgm", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('nikke_bgm', {data: bgm} );
});

app.get("/nikke/bgm/create", (req, res) => {
  res.redirect('/public/nikke_bgm_new.html');
});

// Create
app.post("/nikke/bgm", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const name = req.body.name;
  const scene = req.body.scene;
  const composer = req.body.composer;
  const vocal = req.body.vocal;
  const addeddate = req.body.addeddate;
  bgm.push( { name: name, scene: scene, composer: composer, vocal: vocal, addeddate: addeddate } );
  console.log( bgm );
  res.redirect('/nikke/bgm');
});

app.get("/nikke/bgm/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = bgm[ number ];
  res.render('nikke_bgm_detail', {number: number, data: detail} );
});

// Edit
app.get("/nikke/bgm/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = bgm[ number ];
  res.render('nikke_bgm_edit', {number: number, data: detail} );
});

// Update
app.post("/nikke/bgm/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  bgm[req.params.number].name = req.body.name;
  bgm[req.params.number].scene = req.body.scene;
  bgm[req.params.number].composer = req.body.composer;
  bgm[req.params.number].vocal = req.body.vocal;
  bgm[req.params.number].addeddate = req.body.addeddate;
  console.log( bgm );
  res.redirect('/nikke/bgm/' + req.params.number );
});

// Delete
app.get("/nikke/bgm/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  bgm.splice( req.params.number, 1 );
  res.redirect('/nikke/bgm' );
});

app.get("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('db2', { data: station });
});

app.get("/keiyo_add", (req, res) => {
  let id = req.query.id;
  let code = req.query.code;
  let name = req.query.name;
  let newdata = { id: id, code: code, name: name };
  station.push( newdata );
  res.render('db1', { data: station });
});


app.get("/hello1", (req, res) => {
  const message1 = "Hello world";
  const message2 = "Bon jour";
  res.render('show', { greet1:message1, greet2:message2});
});

app.get("/hello2", (req, res) => {
  res.render('show', { greet1:"Hello world", greet2:"Bon jour"});
});

app.get("/icon", (req, res) => {
  res.render('icon', { filename:"./public/Apple_logo_black.svg", alt:"Apple Logo"});
});

app.get("/omikuji1", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.send( '今日の運勢は' + luck + 'です' );
});

app.get("/omikuji2", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.render( 'omikuji2', {result:luck} );
});

app.get("/janken", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken', display );
});

app.get("/janken2", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  if( hand == 'グー'){
    if( cpu == 'グー') judgement = 'あいこ';
    else if( cpu == 'チョキ'){
      judgement = '勝ち';
      win += 1;
    }else if( cpu == 'パー') judgement = '負け';
  }else if( hand == 'チョキ'){
    if( cpu == 'グー') judgement = '負け';
    else if( cpu == 'チョキ') judgement = 'あいこ';
    else if( cpu == 'パー'){
      judgement = '勝ち';
      win += 1;
    }
  }else if( hand == 'パー'){
    if( cpu == 'グー'){
      judgement = '勝ち';
      win += 1;
    }else if( cpu == 'チョキ') judgement = '負け';
    else if( cpu == 'パー') judgement = 'あいこ';
  }
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken2', display );
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
