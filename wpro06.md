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

    一覧 --> 詳細表示 : /nikke/characters/:number
    詳細表示 --> 一覧
    詳細表示 --> 削除処理 : /nikke/characters/delete/:number

    詳細表示 --> 編集 : /nikke/characters/edit/:number
    編集 --> 一覧
    編集 --> 更新処理 : /nikke/characters/update/:number
    更新処理 --> 一覧

    一覧 --> 新規登録 : /nikke/characters/create
    新規登録 --> 一覧
    新規登録 --> 新規登録処理 : post /nikke/characters
    新規登録処理 --> 一覧
    削除処理 --> 一覧
```

```mermaid
stateDiagram-v2
    [*] --> 一覧 : /nikke/bgm

    一覧 --> 詳細表示 : /nikke/bgm/:number
    詳細表示 --> 一覧
    詳細表示 --> 削除処理 : /nikke/bgm/delete/:number

    詳細表示 --> 編集 : /nikke/bgm/edit/:number
    編集 --> 一覧
    編集 --> 更新処理 : /nikke/bgm/update/:number
    更新処理 --> 一覧

    一覧 --> 新規登録 : /nikke/bgm/create
    新規登録 --> 一覧
    新規登録 --> 新規登録処理 : post /nikke/bgm
    新規登録処理 --> 一覧
    削除処理 --> 一覧
```

```mermaid
stateDiagram-v2
    [*] --> 一覧 : /nikke/events

    一覧 --> 詳細表示 : /nikke/events/:number
    詳細表示 --> 一覧
    詳細表示 --> 削除処理 : /nikke/events/delete/:number

    詳細表示 --> 編集 : /nikke/events/edit/:number
    編集 --> 一覧
    編集 --> 更新処理 : /nikke/events/update/:number
    更新処理 --> 一覧

    一覧 --> 新規登録 : /nikke/events/create
    新規登録 --> 一覧
    新規登録 --> 新規登録処理 : post /nikke/events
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

