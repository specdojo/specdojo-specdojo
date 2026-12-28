---
specdojo:
  id: prj-0001:pjr-wvde-kata-confirm-review-interface-design
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-27T23:58:18Z"
  due_on: null
  completed_at: "2026-12-28T01:07:17Z"
  conclusion: 画面・連携・設計の型 8 種のうち、5 種は確定してよく、2 種は小さな直し、1 種は決定が要ることがわかった
  commit_type: docs
  commit_scope: kata
---

# PJR-WVDE 画面・連携・設計の型 8 種を、確定の前に Fable で review する

## 1. 概要

確定を判断するために、Fable で型を全文読み、確定してよいか・直すか・決めることがあるかを分ける。

## 2. 入力

- 目的: indie が型を確定（`ready`）するかを決めるための、最後の読み込みである。型の採点（grade）は合格済みで、採点の繰り返しは求めない
- 進め方（indie の案、2026-12-28）: Fable で review し、問題がなければ確定していく。`ready` にするのは indie の判断の後で、この項目では行わない
- 対象の型: `ifx-api`・`ifx-cmd`・`ifx-msg`・`clis`・`uis`・`sf-index`・`cdr`・`cdsd`
- 1 つの型は、specdojo-cli の日本語の型のフォルダにある rulebook・recipe・sample・template の、ある物の組とする
- 型の決まりの正本: [[specdojo:rulebook-authoring-standard]]・[[specdojo:sample-authoring-standard]]・[[specdojo:template-authoring-standard]]・[[specdojo:kata-guide]]
- 前の採点の結果: project の実行記録にある、cli の採点の結果のフォルダ。読むだけで、変えない

## 3. 完了条件

- 対象の型を 1 つずつ全文読み、次を確かめてある。
  - その型の成果物を初めて書く人（AI を含む）が、迷わず書けて、書いた物の良し悪しを判断できる。
  - rulebook・recipe・sample・template の間に矛盾が無い。sample が rulebook の決まりを満たす。
  - 隣の型と、書く内容の分担が重ならず、抜けが無い。用語と ID の決まりがそろっている。
  - 事実の誤り、実在しないコマンド・ファイル・項目への参照が無い。
  - 確定した後に変えると利用者が困る決まり（ID・ファイル名・必須の章・項目名）が、今のままでよい。
- 型ごとに、次の 3 つのどれかに判定し、1〜2 文の理由を付けてある。
  - 確定してよい: 直しが要らないか、確定の後で直しても利用者が困らない。
  - 直してから確定: 直す場所（ファイルと行）と、直し方の案がある。
  - indie が決める: 選ぶことがある。選択肢とお勧めがある。
- 直してから確定にするのは、書く人が間違える、矛盾している、後から変えると困る、のどれかに当たるときだけにする。言い回しや好みの指摘は載せない。
- 指摘は、該当の箇所を読み直して正しいことを確かめてある。
- 対応結果に、型ごとの判定の表と、直すことの一覧がある。型の要点（何を書く型か、主な決まり）を、indie が確定を判断できるように型ごとに 2〜3 文で書いてある。
- 調べるだけで、個票のほかのファイルは変えない。`status` も変えない。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                     | 担当 | 状態 | メモ                                                                                                                      |
| --- | ---------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------------------------------- |
| 1   | 型 8 種と型の決まりの正本を全文読む      | DEV  | done | 起票時の既定の行（再現・テストの追加）は調べるだけの項目に合わないため、実際の作業に置き換えた                            |
| 2   | 指摘の箇所を読み直し、正本と突き合わせる | DEV  | done | 検査の実装・schema・隣の型・参照先の ID を確かめた。検査コマンドは sandbox で起動できず、判定の正規表現を grep で再現した |
| 3   | 対応結果にまとめる                       | DEV  | done | 個票のほかのファイルと `status` は変えていない                                                                            |

## 5. 対応結果

### 5.1. 実施内容

- 対象 8 種の rulebook・recipe・sample・template（計 19 ファイル）と、`ifx-cmd` の schema を全文読んだ。型の決まりの正本 4 件と、隣の型（`ifx-index` の rulebook と sample、`sf` の rulebook）も全文読んだ。
- 型が参照する文書 ID の実在、sample の計算値（税額・釣銭・集計）、sample 同士の値（取引番号・レシートのパス・商品コードの桁）の一致を確かめた。
- 判定は、確定してよい 5 種、直してから確定 2 種、indie が決める 1 種である。直すのは cli の rulebook 2 ファイルで、どちらも数行で済む。
- 前の採点の結果は、指摘の裏づけにだけ使った（`cdsd` の指摘は 2026-12-24 の採点にも同じ内容が残っている）。

### 5.2. 型ごとの判定

次の表は、型ごとの要点と、確定の判定・理由を示す。番号（F-1 など）は後ろの一覧に対応する。

| 型         | 型の要点                                                                                                                                                                                                                                                                          | 判定           | 理由                                                                                                                                                                                                |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ifx-api`  | 外部と同期で連携する REST API の契約を、OpenAPI（既定 3.0.3）の YAML 1 ファイルに書く。ファイルは `ifx-api-<term>.yaml`、メタ情報は `x-spec-meta` に置き、`based_on` に `ifx-index` の ID を必ず入れる。エラーの応答 7 種（`400`〜`500`）ごとに、呼び出し側の次の動作を書かせる。 | 確定してよい   | rulebook と sample に食い違いがなく、sample は `ifx-index` と CLI 仕様の sample とも値が合う。`based_on` の必須は隣（`ifx-file`・`ifx-cmd` は任意）より厳しいが、後からゆるめても利用者は困らない。 |
| `ifx-cmd`  | システムが外部の CLI を起動するときの契約（入出力・終了コード・副作用・認証・再試行）を、schema 付きの YAML に書く。引数の表や起動テンプレートは写さず、正本を `command.reference` で指す。4 種（rulebook・recipe・sample・template）がそろう唯一の型である。                     | 直してから確定 | F-1。rulebook を `ready` にした時点で、schema の列挙値の網羅検査（`npm run validate:schema` の一部）が 12 個の値の不足で落ちる。中身の決まりには直す所がない。                                      |
| `ifx-msg`  | 外部との非同期のメッセージ連携を、AsyncAPI（既定 2.6.0）と CloudEvents 1.0 の YAML 1 ファイルに書く。ファイルは `ifx-msg-<term>.yaml`。発行者と購読者の名前、配信と順序の保証、`source` と `id` の組での重複の判定を書かせる。                                                    | indie が決める | D-1。rulebook は「一覧に行を置いてから作る」と定めるが、sample は `ifx-index` の sample に行が無い連携を書いている（sample 自身が未掲載と明記）。rulebook には直す所がない。                        |
| `clis`     | システム自身が提供する CLI のコマンド群について、利用目的・操作の流れ・入出力の要点・終了コードと次の手を Markdown に書く。構文と引数はコマンドリファレンスに任せ、写さない。必須の章は 6 つ、`type` は `ui` である。                                                             | 確定してよい   | rulebook の章と sample の章が一致し、sample は API・コマンド連携の sample と値が合う。直しは要らない。                                                                                              |
| `uis`      | GUI の 1 画面について、表示項目・操作・遷移・バリデーション・エラー時の回復を Markdown に書く。配置や色は書かず、デザインシステムに任せる。必須の章は 6 つ（入力があれば 7 つ）、ファイルは `uis-<term>.md` である。                                                              | 確定してよい   | sample は必須の章をすべて持ち、税額と釣銭の例も計算が合う。直しは要らない。                                                                                                                         |
| `sf-index` | システム化機能の全体の一覧を `sf-index.md` の 1 ファイルに書く。機能 ID は `SF-<AREA>-<NN>` で、採番後は意味を変えず再利用しない。一覧は標準 6 列とし、業務プロセス領域のすべてを機能か「システム化しない理由」に対応させる。                                                     | 確定してよい   | 機能 ID の形は個別の機能仕様の sample（`SF-POS-01`）と一致する。sample の小さな抜け（A-1）は確定の後で直しても利用者は困らない。                                                                    |
| `cdr`      | agent 向けのコーディング規約を `.github/instructions/<言語>.instructions.md` に書き、ほかの環境には正本を読み込むだけのラッパーを置く。ID は `<言語>-instructions`、章は 7 つ（動的型で型ヒントも使わない言語だけ「型」を省ける）。検証は実行できるコマンドの表で書かせる。       | 確定してよい   | rulebook・sample・template の章が一致し、既存の規約のカタログ登録（`typescript-instructions`）も ID とパスの決まりに沿う。直しは要らない。                                                          |
| `cdsd`     | 業務で保持する情報のまとまり（概念データストア）ごとに、管理の単位・正本か派生か・更新の責務を Markdown に書く。一覧は標準 6 列で列順を固定し、本文は 5 章とする。項目の型や保存形式は書かない。                                                                                  | 直してから確定 | F-2。rulebook が保管場所の文書を旧い略号 `SLL` で指しており、今の型（`sld`）と合わない。書く人が実在しない `sll-` の文書を探す。                                                                    |

### 5.3. 直すことの一覧（確定の前）

- F-1（`ifx-cmd`）: `cli:docs/ja/specdojo/rulebooks/ifx-cmd-rulebook.md` の本文に、schema の文字列の列挙値 12 個が出てこない。
  - 根拠: [[specdojo:rulebook-authoring-standard|Rulebook 記述標準]] の「運用ルール」は、`status: ready` で `target_format: yaml` の rulebook に schema の列挙値の明記を求め、`cli:packages/docs-lint/src/validate-rulebook-schema-enums.ts` が検査する。`ifx-cmd` は対象 8 種のうち schema（`ifx-cmd.schema.yaml`）を持つ唯一の型で、`ready` にした時点で初めて検査の対象になる。
  - 足りない値: `template`、`draft`、`ready`、`deprecated`（45・47 行の表）、`argument`、`option`、`positional`、`literal`、`generated`、`config`、`secret`、`user_input`（69 行の `arguments` の段落）。`api` と終了コードの区分 7 個は本文にある。
  - 直し方の案: 45 行の `type` の値を「`api`（雛形自身は `template`）」、47 行の `status` の値を「`draft` / `ready` / `deprecated`」にする（`ready` 済みの `ifx-index` の rulebook と同じ書き方）。69 行の段落に、既存仕様の `kind`（`argument` / `option` / `positional`）と `value_source`（`literal` / `generated` / `config` / `secret` / `user_input`）の値を 1 文で足す。
  - 確かめ方: 直した後、rulebook を `ready` にした状態で `npm run validate:schema:rulebook-enums`（cli）が通ること。
- F-2（`cdsd`）: `cli:docs/ja/specdojo/rulebooks/cdsd-rulebook.md` の 82 行「保管場所一覧（SLL）」と 101 行「SLL」。
  - 根拠: 保管場所の型は `sld`（[[specdojo:sld-rulebook]]）で、同 rulebook は「旧来の `sll-` プレフィックスは新規に採番しません」と定める。`cdsd` の sample は正しく `specdojo:sld-sample` を参照しており、rulebook だけが旧い。
  - 直し方の案: 2 か所の `SLL` を `SLD` にする。

### 5.4. indie が決めること

- D-1（`ifx-msg`）: sample が、一覧に行の無い連携を書いていることをどうするか。
  - 事実: `cli:docs/ja/specdojo/samples/ifx-msg-sample.yaml` の 10 行と 27 行が「一覧に未掲載」と明記している。`ifx-index` の sample（`ready`）は対象を現金販売の 3 連携に限っており、在庫変更の通知を含まない。
  - 案 A（お勧め）: 今のまま確定する。初めて書く人は sample の注記から「採用するときは一覧に行を足す」と読める。rulebook の決まりは変わらないので、sample を後から直しても利用者は困らない。
  - 案 B: 確定の前に、`ifx-index` の sample に「本部への在庫変更通知」の行（`kind: メッセージ`）を足し、`ifx-msg` の sample の注記を外す。`ready` 済みの sample と、その対象範囲のコメントを変えることになる。
  - お勧めの理由: 案 B は対象外の sample の範囲を広げる変更で、確定を止めるほどの害が今の形に無い。そろえたい場合は、確定の後の todo にできる。

### 5.5. 確定の後でよい直し

確定を止めないが、気づいた食い違いを残す。どれも後から直しても、書かれた成果物は変えずに済む。

- A-1（`sf-index`）: sample の「機能構成」は、つけ販売（`P-04`）を元の区分（販売）から「つけ」へ移しているが、理由を書いていない（入荷 `P-02` の移動には理由がある）。rulebook の「機能構成」は、区分を分けるときに理由を求める。
- A-2（`uis`・`clis`）: どちらも `part_of` に「所属する索引」を書けるが、画面や CLI の索引の型（rulebook と接頭辞）は無い。任意の項目なので書く人は空にでき、索引の型を足すときも今の成果物は変わらない。
- A-3（`uis`・`clis`）: 同じ役目の章の名前が、`uis` は「対象ユーザー/利用目的」、`clis` は「利用目的と対象ユーザー」で違う。どちらも誤りではなく、既存の成果物もそれぞれの名前で書かれている。章の名前は確定の後に変えると利用者が困るため、そろえるなら確定の前だが、そろえなくてよいと判断した。
- A-4（`cdr`）: カタログの `base_path` の例が `/.github/instructions` だけで、プロダクトのリポジトリが別のとき（`<repo>:.github/instructions`）に触れていない。カタログの rulebook が両方の形を定めているので、書く人はそちらで分かる。
- A-5（sample 同士）: 商品の識別子が、業務データ辞書と `ifx-msg` の sample では商品 ID（`PRD-001`）、`uis`・`ifx-api` の sample では 4〜13 桁の商品コードで、辞書の sample に商品コードが無い。

### 5.6. 残課題

- F-1 と F-2 の直しは、この項目では行っていない（調べるだけの項目のため）。直す todo の起票が要る。
- F-1 の検査は、sandbox で `node` を起動できず実行していない。検査の正規表現を grep で再現し、rulebook の本文（12 行目以降）に上の 12 個が独立した語として出ないことを確かめた。
- `ifx-cmd` の recipe・sample・template は既に `ready` で、rulebook だけが `draft` である。ほかの 7 種は sample・template とも `draft` で、rulebook と一緒に確定することになる。
- 一時ファイル `tmp/wvde-enum-check.mts`（project の worktree、commit の対象外）を消せずに残した。

## 6. 関連ドキュメント

- [[specdojo:rulebook-authoring-standard]]: 列挙値の網羅検査の決まり（F-1 の根拠）
- [[specdojo:kata-guide]]: 型の種別ごとの役割
- [[specdojo:ifx-cmd-rulebook]]・[[specdojo:cdsd-rulebook]]: 直す対象
- [[specdojo:sld-rulebook]]: 保管場所の型の今の接頭辞（F-2 の根拠）
- [[specdojo:ifx-index-rulebook]]・[[specdojo:ifx-index-sample]]・[[specdojo:ifx-msg-sample]]: D-1 の対象
- [[specdojo:ifx-api-rulebook]]・[[specdojo:ifx-msg-rulebook]]・[[specdojo:clis-rulebook]]・[[specdojo:uis-rulebook]]・[[specdojo:sf-index-rulebook]]・[[specdojo:cdr-rulebook]]: 確かめた型
