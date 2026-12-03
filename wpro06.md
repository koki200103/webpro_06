# webpro_06のページ遷移図

### じゃんけん関係
#### ページ遷移図
```mermaid
stateDiagram-v2
[*] --> /public/janken.html
/public/janken.html --> /janken:手を選択(1)
/janken --> /janken:手を選択(2)
```
```mermaid
stateDiagram-v2
    [*] --> 一覧 : /keiyo2

    一覧 --> 詳細表示 : /keiyo2/:number
    詳細表示 --> 一覧
    詳細表示 --> 削除処理 : /keiyo2/delete/:number

    詳細表示 --> 編集 : /keiyo2/edit/:number
    編集 --> 一覧
    編集 --> 更新処理 : /keiyo2/update/:number
    更新処理 --> 一覧

    一覧 --> 新規登録 : /keiyo2/create
    新規登録 --> 一覧
    新規登録 --> 新規登録処理 : post /keiyo2
    新規登録処理 --> 一覧
    削除処理 --> 一覧
```

```mermaid
stateDiagram-v2
    [*] --> 一覧 : /nikke/characters

    一覧 --> 詳細表示 : /nikke/:number
    詳細表示 --> 一覧
    詳細表示 --> 削除処理 : /nikke/delete/:number

    詳細表示 --> 編集 : /nikke/edit/:number
    編集 --> 一覧
    編集 --> 更新処理 : /nikke/update/:number
    更新処理 --> 一覧

    一覧 --> 新規登録 : /nikke/create
    新規登録 --> 一覧
    新規登録 --> 新規登録処理 : post /nikke
    新規登録処理 --> 一覧
    削除処理 --> 一覧
```

#### (1)のパラメータ

パラメータ名 | 属性 | 内容 | 値
-|-|-|-
hand | text | ユーザの手 | グー/チョキ/パー
win | hidden | 勝利数 | 0
total | hidden | 対戦数 | 0

#### (2)のパラメータ

パラメータ名 | 属性 | 内容 | 値
-|-|-|-
hand | text | ユーザの手 | グー/チョキ/パー
win | hidden | 勝利数 | これまでの勝利数
total | hidden | 対戦数 | これまでの対戦数

