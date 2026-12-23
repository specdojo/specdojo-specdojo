---
specdojo:
  id: prj-0001:pjr-sj4y-i18n-draft-review-04
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-22T22:41:45Z"
  completed_at: "2026-12-23T06:49:25Z"
  conclusion: 第 04 組の英語版を Fable が原文と突き合わせて直し、feature/v0.20.0-i18n に入った。
  derived_from:
    - PJR-CYHR
---

# PJR-SJ4Y draft の英語版を別の agent がレビューする（第 4 組／18）

## 1. 概要

opus が訳した第 4 組の 5 件を、fable が原文との照合と英語だけの通読で確かめて直す

## 2. 入力

- レビューの手順は PJR-480W の対応結果の「全件に使うレビュー手順案」による
- 2026-12-23 に indie が、レビューの担い手を fable にするよう依頼した

## 3. 完了条件

第 4 組の英訳（同じ番号の「英訳する」の項目）が cli の feature/v0.20.0-i18n に入った後に行う。原文は cli の日本語版の同じ相対パス。

- 次の 5 件の全文を、原文と 1 文ずつ（表はセルごと、図・コードは訳した行ごとに）照合し、主体・動作・強さ・条件・例外・数値・範囲の食い違いと、抜け・足しすぎを直してある。
  - `cli:docs/en/specdojo/guides/record-event-versioning-guide.md`
  - `cli:docs/en/specdojo/guides/remote-host-development-guide.md`
  - `cli:docs/en/specdojo/references/skill-reference.md`
  - `cli:docs/en/specdojo/references/specdojo-config-reference.md`
  - `cli:docs/en/specdojo/philosophy/specdojo-philosophy.md`
- 原文を見ずに全文を英語だけで読み、意味が取れない・取り違える箇所を直し、直した差分を原文と照合し直してある。
- 日本語が残っていない。名前を挙げている章が、英語版のある参照先の見出しと同じである。訳語が用語集と翻訳標準に合っている。
- 意味・強さ・範囲の誤りは、原文・直す前・直した訳を対応結果の表に書く。読みやすさだけの直しは、文書ごとの件数だけでよい。
- 2 件以上の文書にある同じ種類の誤りは、翻訳標準か用語集に足す決まりの案として書く。原文の側の誤りや食い違いは、直さずに一覧に書く。
- 日本語の原文 `cli:docs/ja/` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。用語集の完成例 `cli:docs/ja/specdojo/samples/gl-sample.yaml` は変えない。構造の検査 `cli:tests/docs/specdojo/translations.test.ts` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。
- 整形・lint と、構造の検査が通る。流せない検査は親の検証と orchestrator に任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。用語の警告の一覧は orchestrator が流して見る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                                           | 担当 | 状態 | メモ                                                                      |
| --- | -------------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------- |
| 1   | 5 件を原文と 1 文ずつ（表はセルごと）照合して直す              | DEV  | done | 意味・範囲・主体・足しすぎ 13 か所を直した                                |
| 2   | 原文を見ずに英語だけで通読して直し、直した差分を原文と照合する | DEV  | done | 読みやすさだけの直し 37 か所。直した文は原文と照合し直した                |
| 3   | 日本語の残り・章の名前・訳語を確かめる                         | DEV  | done | 日本語は定義の節のバッククォートの中の 3 行だけ。参照先の見出しは一致     |
| 4   | 決まりの案・原文の側の食い違い・直さなかった判断を書く         | DEV  | done | 対応結果に記載                                                            |
| 5   | 整形と検査                                                     | DEV  | done | Prettier は実行済み。構造の検査と lint は親の検証に任せる（申し送り参照） |

## 5. 対応結果

### 5.1. 実施範囲と結果

opus が訳した第 4 組の 5 件（`cli:docs/en/specdojo/` 配下）を、fable が原文（`cli:docs/ja/specdojo/` の同じ相対パス）と 1 文ずつ、表はセルごと、図とコードは訳した行ごとに照合した。続けて英語だけで全文を通読し、直した文を原文と照合し直した。原文は計 1,567 行、英語版は計 1,577 行（frontmatter・空行を含む）で、直した後も英語版の行数は変わらない。

5 件とも直した。見出し・表の行数と列数・リンク・コードブロック・`translated_from` は変えていない。日本語の原文、翻訳標準、用語集、用語集の完成例、構造の検査、`CHANGELOG.md`、設定は変えていない。`status` は draft のままである。

| 対象（`cli:docs/en/specdojo/` からの相対パス） | 意味・範囲などの直し | 読みやすさだけの直し |
| ---------------------------------------------- | -------------------- | -------------------- |
| `guides/record-event-versioning-guide.md`      | 1                    | 5                    |
| `guides/remote-host-development-guide.md`      | 3                    | 10                   |
| `references/skill-reference.md`                | 0                    | 1                    |
| `references/specdojo-config-reference.md`      | 5                    | 14                   |
| `philosophy/specdojo-philosophy.md`            | 4                    | 7                    |

強さ（必須・禁止・推奨・任意）と数値の食い違い、文や表の行の抜けは見つからなかった。

### 5.2. 記録のイベントの版と移行ガイドの対比

| 場所                              | 原文                                                               | 直す前の訳                                                                             | 直した訳                                                                                                    | 種類                                                 |
| --------------------------------- | ------------------------------------------------------------------ | -------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| 「昔の置き場から移す」の 3 項目め | 読み手は、同じ秒のイベントを両方の置き場で同じ昔の名前の順に並べる | The reader orders events in the same second, in either location, by the same old name. | For events in the same second, the reader uses the same order in both locations: the order of the old names | 意味: 1 つの同じ名前で並べる、と読める。原文は同じ順 |

### 5.3. 常時稼働ホスト運用ガイドの対比

| 場所                                 | 原文                                                  | 直す前の訳                                                       | 直した訳                                                                                    | 種類                                                                 |
| ------------------------------------ | ----------------------------------------------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| 「構成の要素」の表の 2 行目          | ネットワーク到達手段／外出先からホストへ接続する      | Means of reaching the network／Connects to the host from outside | Means of reaching the host over the network／Connects to the host when you are away from it | 意味: ネットワークそのものへ届く手段と読める。原文はホストへ届く手段 |
| 「運用上のセキュリティ」の 1 項目め  | ネットワーク到達手段は認証付きのものを使う            | Use an authenticated means of reaching the network               | Use an authenticated means of reaching the host over the network                            | 意味: 同上                                                           |
| 「Dev Container を生成する（任意）」 | Dev Container CLI の不足は警告として出ますが…必要です | appears only as a warning, but it is necessary                   | is reported as a warning, but the CLI is necessary                                          | 足しすぎ: only は原文にない。it が警告を指すとも読めた               |

### 5.4. SpecDojo設定リファレンスの対比

| 場所                                   | 原文                                                            | 直す前の訳                                                                  | 直した訳                                                                         | 種類                                                                          |
| -------------------------------------- | --------------------------------------------------------------- | --------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `output_locale` の範囲の一覧（3 か所） | `catalog`・`register`・`exec` の画面の表示                      | the terminal display                                                        | the on-screen display                                                            | 足しすぎ: 画面を terminal に限る根拠が原文にない。同じ一覧のほかの行は screen |
| 「`sync` のキー」の routine の段落     | routine ごとの取り合いは定義の `policy.lease` で選びます        | Whether each routine competes for a lease before it runs is selected        | Whether each routine competes for a lease is selected                            | 足しすぎ: before it runs は原文にない                                         |
| 「`run`のキー」の除外の例              | `lint-fm`・`lint-md` と `specdojo-lp` の `typecheck` だけが有効 | makes only `lint-fm`, `lint-md`, and `typecheck` of `specdojo-lp` effective | makes only `lint-fm` and `lint-md`, plus `typecheck` of `specdojo-lp`, effective | 範囲: 3 つとも `specdojo-lp` の検証と読める。原文は `typecheck` だけ          |

### 5.5. SpecDojo の考え方の対比

| 場所                                  | 原文                                                                  | 直す前の訳                                                                                  | 直した訳                                                                                        | 種類                                                                    |
| ------------------------------------- | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| 「理解の負債とは」の 2 段落め         | 判断の経緯と成果物のつながりが失われることです                        | the history of decisions and the links to deliverables are lost                             | the link between the history of decisions and the deliverables is lost                          | 意味: 経緯と、つながりの 2 つが失われると読める。原文は両者のつながり   |
| 「各概念との関係」の表の最後の行      | 全部を書かせようとして続かなくなることも、理解の負債の原因になるため  | trying to make people write everything until they can no longer continue is also a cause    | trying to make people write everything, so that the work cannot be sustained, is also a cause   | 意味: 続かなくなるまで書かせる、と読める。原文は結果として続かなくなる  |
| 「三つの関係」の 2 項目め             | 必要な型が揃い信頼できれば型を全面的に基準にし…型に縛られずに進めます | follow the kata fully; … base the work on the recipe; … proceed without being bound by kata | it follows the kata fully; … it bases the work on the recipe; … it proceeds without being bound | 主体: 読み手への命令と読める。原文は Ryu が何をするかの説明             |
| 「典型的な誤り」（道場）の表の 3 行目 | strategy の生成結果に従う                                             | Follow the result of generating the strategy                                                | Follow what is generated from the strategy                                                      | 意味: strategy を生成した結果と読める。原文は strategy から生成したもの |

### 5.6. 直さなかった判断

- 「SpecDojo の考え方」の「分野: 継続的仕様工学」に、日本語が 3 行残る（分野の日本語名 `継続的仕様工学` と愛称 `Spec道`、日本語の定義の文、読み方 `シー・スペック・イー`）。この章は日本語名と日本語の定義そのものを定める章で、英語の定義の文は原文に別の行としてある。訳すと定義が二重になり、日本語名を引けなくなるため、翻訳標準の「訳さないもの」（バッククォートの中の値は日本語のまま残して英語の説明を添える）に合わせた訳のまま残した。ほかの 4 件に日本語の文字は残っていない。
- 同じ文書の「分野」は field のままにした。原文にある英語の定義の文は discipline だが、この文書は「規律」（コードと同じ規律）に discipline を使っており、同じ語にすると 2 つの意味が紛れる。
- 同じ文書の表「三つの概念と役割」の列「読み」は Meaning のままにした。セルの中身は `型`・`技`・`流` の訳（Form・Technique・Approach）で、英語版では読みではなく意味を示す列になっている。
- 「常時稼働ホスト運用ガイド」の「作業端末」は work terminal のままにした。翻訳標準が「端末」を機器の種類に具体化しないよう定めている。
- 「記録のイベントの版と移行ガイド」の「昔の置き場から移す」の「版を上げたときは」は When you have upgraded のままにした。何の版かを原文が書いていないため、訳で補っていない（原文の側の一覧を参照）。
- 設定リファレンスの「読み取り範囲」（provider の表）と「英語になる範囲」の range は残した。ほかの「範囲」（同期・変更・許可・参照・更新・例外）は scope にそろえた。
- プレースホルダの `<出どころ>`・`<項目 ID>`・`<親名>`・`<リポジトリ名>` などは、英語版のほかの文書と同じ英語の名前（`<origin>`・`<item ID>` など）のままにした。
- コミットメッセージの例（`feat: 機能追加`、本文の例のコードブロック）は英語の例のままにした。例であり、道具が読む値ではない。

### 5.7. 翻訳標準・用語集に足す決まりの案

2 件以上の文書にあった同じ種類の誤りから、次の案を出す（本項目では標準と用語集を変えていない）。

- 翻訳標準「基本方針」の「原文に無い具体化もしない」の例に足す: 原文にない限定や時点の語（`only`、`before it runs`、`from the second time on`）と、場所の具体化（「画面」を `terminal` にする）を足さない（イベントの版のガイド・常時稼働ホストのガイド・設定リファレンスの 3 件にあった）。
- 翻訳標準「強さと言い回し」の言い回しの表に足す: 「A と B のつながり（関係）」は `the link between A and B` とし、`A and the links to B` にしない。「A・B と C の D」のように修飾が最後の語だけにかかる並びは、`A and B, plus D of C` のように係り先が分かる形にする（考え方の文書・設定リファレンスの 2 件にあった）。
- 同じ表に足す: 適用・影響・同期・変更の「範囲」は `scope`。`range` は数値や連続した区間にだけ使う（常時稼働ホストのガイド・設定リファレンス・考え方の文書の 3 件にあった）。
- 翻訳標準「文体」に足す: 道具や概念の動きを説明する文（主語が道具・概念）は、主語を残した平叙文で訳し、読み手への命令形にしない。命令形は読み手が行う規則・手順にだけ使う（考え方の文書にあり、第 5 組までのレビューでも主体の取り違えとして出ている）。

### 5.8. 原文の側の誤りや食い違い（直していない）

- `guides/record-event-versioning-guide.md` の「昔の置き場から移す」: 「版を上げたときは」が何の版か（CLI の版か、イベントの `v` か）を書いていない。同じ文書の「版を上げる」はイベントの `v` を指すが、置き場を移す操作は `v` を上げない。
- 同じ文書の「移行の道具」: 「段の `--dry-run` は…何度流しても同じ結果になり、2 回目は書き換える件数が 0 になります」。`--dry-run` は何も書かないので、同じ結果になるなら 2 回目も件数は変わらない。「昔の置き場から移す」の「移した後は移す件数が 0」と同じく、本実行の後のことと思われる。
- `guides/remote-host-development-guide.md` の「実行環境の起動に失敗する」: 「既存の workspace へ本体の更新を反映するには」の「本体」が、本体スクリプトか SpecDojo 本体かを書いていない。英語版は本体スクリプト（the main script）としている。
- `references/specdojo-config-reference.md` の「`references`のキー」の表の `antigravity` の行: 「セッションの `read_file(<path>/)` と `write_file(<path>/)` の deny を生成し」は、deny が両方にかかるとも読める。英語版は、読み取りの許可と書き込みの deny として訳している。
- `philosophy/specdojo-philosophy.md` の「定義」: 英語の定義の文は「成果物」を artifacts、「分野」を discipline と書く。用語集の `englishName` は deliverable で、英語版の本文は deliverables と field を使うため、同じ文書の中で語が 2 つになる。
- 同じ文書の表「三つの概念と役割」: 列の名前は「読み」だが、セルは `型`・`技`・`流` で、読み（かた・わざ・りゅう）ではない。

### 5.9. 章の名前と、英語版がまだ無い参照先

英語版のある参照先は、見出しと題名が一致した。次の章の名前を照合した。

- plan・result ライフサイクルガイドの `Migrating existing records`・`Projects with dedicated branches enabled`。
- 実行の見張りガイドの `Applying remedies to stopped runs`、exec設定ガイドの `Permission settings per provider`・`exec-defaults`、exec運用ガイドの `Interruption, correction, and re-execution`、routine運用ガイドの `cron settings in a devcontainer`。
- 登録簿運用ガイドの `Criteria for registering`・`` Moving the dedicated branch from `register_sync` to `sync` ``。
- 複数リポジトリの運用ガイドの `Worktrees and integration order for multiple repositories`・`Failure and resumption of multi-repository integration`、ドキュメント編集ガイドの `Including documents of product repositories`。
- シビックテック入門ガイドの `Comprehension debt and kata`・`Do not require every kata`。
- 5 件の中で互いに、または自分の章として挙げる名前（`Migration path when raising the version`・`Old formats that v1 still reads`・`Moving from the old location`・`Connecting to the container through the host`・`Handling a disconnected execution`・`Checking that it is working`・`Registering cron`・`Keys of repos` などの設定リファレンスの各章・`The field: Continuous Specification Engineering`・`Basic policies`・`The dojo metaphor: Kata, Waza, and Ryu`・`Principles for designing and operating documentation`）。

次の参照先は英語版がまだ無い。英訳が入ったときに、訳文で挙げている章の名前を照合する。

- `specdojo:command-reference-setup`: `Migration notices (notice)`・`doctor`・`devcontainer`・`devcontainer scaffold`。
- `specdojo:command-reference-exec`: `routine`。
- `specdojo:command-reference-orchestrator`: `guarded-push`。
- `specdojo:timeline-design-guide`: 章の名前は挙げていない。表示名は Guide to Migrating from Timeline としている。

ほかの英語版の文書が今回の 5 件を指す表示名に、題名と違うものがある（範囲の外のため直していない）。常時稼働ホスト運用ガイド（題名は Always-On Host Operation Guide）を `Always-on Host Development Guide (Japanese)` と書く箇所が 1 つ、設定リファレンス（題名は SpecDojo Configuration Reference）を `Configuration Reference` と書く箇所が 5 つ、`specdojo.config.json Reference` と書く箇所が 5 つ、skill リファレンス（題名は Orchestrator Skill Reference）を `Skill Reference` と書く箇所が 1 つある。

### 5.10. 検証と申し送り

- 5 件に Prettier をかけ、その後の確認（`--check`）も通った。表の桁そろえで 4 件が整形された。
- 5 件の日本語の文字（ひらがな・カタカナ・漢字・全角の記号）を検索で確かめた。残るのは「直さなかった判断」に書いた考え方の文書の 3 行だけである。
- 構造の検査（`specdojo-docs-lint translation-structure` と `cli:tests/docs/specdojo/translations.test.ts`）と Markdown の lint は、executor からは流していない。親の検証（`cli:test-docs`・`cli:lint-md-changed`・`cli:lint-fm-changed`）に任せる。
- 用語の警告の一覧は orchestrator が流して見る。
- 一時ファイルを消せなかった。プロジェクトリポジトリの worktree の `tmp/sj4y/rep.py`・`tmp/sj4y/a.json`・`tmp/sj4y/b.json` が残る（置換用に作ったが実行は許可されず、使っていない。`tmp/` は commit の対象外）。
- cli の作業ツリーの git の状態（ブランチと HEAD）は、executor から git を流せず確かめていない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-480w-i18n-cross-agent-review|レビューの手順の元（PJR-480W）]]
- [[prj-0001:pjr-cyhr-i18n-docs-and-kata|統括の項目（PJR-CYHR）]]
- [[specdojo:translation-standard|翻訳標準]]
- [[specdojo:record-event-versioning-guide|記録のイベントの版と移行ガイド]]
- [[specdojo:remote-host-development-guide|常時稼働ホスト運用ガイド]]
- [[specdojo:skill-reference|オーケストレーターの skill リファレンス]]
- [[specdojo:specdojo-config-reference|SpecDojo設定リファレンス]]
- [[specdojo:specdojo-philosophy|SpecDojo の考え方]]
