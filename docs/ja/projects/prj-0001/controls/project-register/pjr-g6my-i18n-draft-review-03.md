---
specdojo:
  id: prj-0001:pjr-g6my-i18n-draft-review-03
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
  registered_at: "2026-12-22T22:41:41Z"
  completed_at: "2026-12-23T06:48:46Z"
  conclusion: 第 03 組の英語版を Fable が原文と突き合わせて直し、feature/v0.20.0-i18n に入った。
  derived_from:
    - PJR-CYHR
---

# PJR-G6MY draft の英語版を別の agent がレビューする（第 3 組／18）

## 1. 概要

opus が訳した第 3 組の 8 件を、fable が原文との照合と英語だけの通読で確かめて直す

## 2. 入力

- レビューの手順は PJR-480W の対応結果の「全件に使うレビュー手順案」による
- 2026-12-23 に indie が、レビューの担い手を fable にするよう依頼した

- 作業用の一時ファイルは作らない。作って消せなかったときは、パスを申し送りに書けば「一時ファイルを残さない」を満たしたものとし、完了として報告してよい（orchestrator が消す）

## 3. 完了条件

第 3 組の英訳（同じ番号の「英訳する」の項目）が cli の `feature/v0.20.0-i18n` に入った後に行う。原文は `cli:docs/ja/` の同じパス。

- 次の 8 件の全文を、原文と 1 文ずつ（表はセルごと、図・コードは訳した行ごとに）照合し、主体・動作・強さ・条件・例外・数値・範囲の食い違いと、抜け・足しすぎを直してある。
  - `cli:docs/en/specdojo/references/deliverables-reference.md`
  - `cli:docs/en/specdojo/references/directory-layout-reference.md`
  - `cli:docs/en/specdojo/guides/exec-watch-guide.md`
  - `cli:docs/en/specdojo/guides/job-sequence-guide.md`
  - `cli:docs/en/specdojo/guides/multi-repository-guide.md`
  - `cli:docs/en/specdojo/philosophy/needs-to-implementation-philosophy.md`
  - `cli:docs/en/specdojo/guides/orchestrator-skill-guide.md`
  - `cli:docs/en/specdojo/guides/project-move-guide.md`
- 原文を見ずに全文を英語だけで読み、意味が取れない・取り違える箇所を直し、直した差分を原文と照合し直してある。
- 日本語が残っていない。名前を挙げている章が、英語版のある参照先の見出しと同じである。訳語が用語集と翻訳標準に合っている。
- 意味・強さ・範囲の誤りは、原文・直す前・直した訳を対応結果の表に書く。読みやすさだけの直しは、文書ごとの件数だけでよい。
- 2 件以上の文書にある同じ種類の誤りは、翻訳標準か用語集に足す決まりの案として書く。原文の側の誤りや食い違いは、直さずに一覧に書く。
- 日本語の原文・用語集・翻訳標準・`CHANGELOG.md`・保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない。
- 整形・lint と、構造の検査（`cli:tests/docs/specdojo/translations.test.ts`、CLI が動かなければ親の検証に任せる）が通る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                                   | 担当 | 状態 | メモ                                                      |
| --- | ------------------------------------------------------ | ---- | ---- | --------------------------------------------------------- |
| 1   | 8 件を原文と 1 文ずつ（表はセル、図・コードは行）照合  | DEV  | done | 意味・主体・範囲・訳語の食い違い 21 件を直した            |
| 2   | 原文を見ずに英語だけで通読し、直した差分を原文と再照合 | DEV  | done | 読みやすさだけの直しは 24 件                              |
| 3   | 残った日本語・章名・訳語の確認                         | DEV  | done | 日本語の残りは 0 件。英語版のある参照先の章名はすべて一致 |
| 4   | 決まりの案と、原文の側の論点の一覧を書く               | DEV  | done | 対応結果に記載                                            |
| 5   | 整形と検査                                             | DEV  | done | Prettier は実行済み。構造の検査と lint は親の検証に任せた |

## 5. 対応結果

### 5.1. 実施範囲と結果

opus が訳した第 3 組の 8 件を fable がレビューした。cli の task worktree（`exec/prj-0001-PJR-G6MY`）で作業し、ブランチの切り替えと commit はしていない。8 件とも全文を原文と照合し、その後に英語だけで通読して、直した箇所を原文と照合し直した。日本語の原文・用語集・翻訳標準・`CHANGELOG.md`・設定は変えていない。一時ファイルは作っていない。

| 対象（`cli:docs/en/specdojo/` からの相対パス）     | 英語の行数 | 意味・主体・範囲・訳語の直し | 読みやすさだけの直し |
| -------------------------------------------------- | ---------- | ---------------------------- | -------------------- |
| `references/deliverables-reference.md`             | 401        | 3                            | 3                    |
| `references/directory-layout-reference.md`         | 315        | 2                            | 2                    |
| `guides/exec-watch-guide.md`                       | 157        | 4                            | 7                    |
| `guides/job-sequence-guide.md`                     | 110        | 1                            | 2                    |
| `guides/multi-repository-guide.md`                 | 231        | 2                            | 0                    |
| `philosophy/needs-to-implementation-philosophy.md` | 226        | 5                            | 5                    |
| `guides/orchestrator-skill-guide.md`               | 88         | 1                            | 1                    |
| `guides/project-move-guide.md`                     | 425        | 3                            | 4                    |

行数は 8 件とも直す前と同じで、見出し・表・コードブロック・リンクの数は変えていない。

### 5.2. 意味・主体・範囲・訳語の直し

| 文書・場所                                   | 原文（抜粋）                                                                                        | 直す前の訳                                                                       | 直した訳                                                                                  | 種類                                                      |
| -------------------------------------------- | --------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| deliverables-reference 成果物カタログ        | 読みやすい一覧・確認用ビューを生成する                                                              | readable lists and review views                                                  | readable lists and views for checking                                                     | 訳語: `review` はレビューの段・観点だけに使う             |
| deliverables-reference プロジェクト定義      | 課題一覧、原因、解決策候補                                                                          | Issues, causes, candidate approaches                                             | List of issues, causes, candidate approaches                                              | 抜け: 「一覧」                                            |
| deliverables-reference 移行計画              | 運用移管と初期体制の差分                                                                            | the differences in the initial setup                                             | the differences in the initial staffing                                                   | 意味: 体制は人の配置。同じ表の「初期増員体制」と揃えた    |
| directory-layout-reference 定義のツリー      | 定期実行ルーチン                                                                                    | Routines                                                                         | Periodic routines                                                                         | 抜け: 「定期実行」                                        |
| directory-layout-reference 実行管理のツリー  | 継続品質評価（最新状態）                                                                            | Continuous quality assessment                                                    | Continuous quality evaluation                                                             | 訳語: 評価は evaluation（同じツリーの評価 plan と揃えた） |
| exec-watch-guide 止まった実行を見張る        | cron と routine だけで動き                                                                          | It runs only from cron and a routine                                             | It runs with cron and a routine alone                                                     | 意味: 起動元の限定ではなく、ほかに要るものがない          |
| exec-watch-guide 止まった実行を見張る        | 親の検証の失敗した最後の試行と `integrate.log` だけを読みます                                       | only the last attempt whose parent validation failed                             | only the last failed attempt of the parent validation                                     | 範囲: 読むのは親の検証の試行のログ                        |
| exec-watch-guide 手当てを打つ                | 設定のキーは exec設定ガイドの「見張りの手当て」に書きます                                           | Write the setting keys as described in …                                         | The setting keys are described in …                                                       | 主体: 読み手への指示ではなく説明の所在                    |
| exec-watch-guide 手当てを打つ                | どのコマンドにも `--project` と `--if-busy skip` を付けます。…待たずに代わりの agent で流し直します | Add … to every command. For the lift time, use … rerun with the substitute agent | The watch adds … to every command. … it uses … the watch reruns with the substitute agent | 主体: 見張りの動作を読み手への命令にしていた              |
| job-sequence-guide 結果と再試行              | `resume` 段が成功した後の段で失敗・延期した場合は                                                   | If a step after the `resume` step succeeded has failed or been deferred          | If the `resume` step succeeded and a later step failed or was deferred                    | 条件: 「成功した」の係り先を取り違える                    |
| multi-repository-guide トレーサビリティ      | 未統合と記録したままプロジェクト側を先に統合します                                                  | the project side is integrated first, while it is recorded as not integrated     | … first while the product is still recorded as not integrated                             | 主体: it がプロジェクト側に読める                         |
| multi-repository-guide 統合順序              | 統合は次の順序で行います（手順 1〜5）                                                               | Commit the commit targets … Process … Integrate … remove …                       | … the commit targets are committed … The products are processed … are removed             | 主体: runner の動作を読み手への命令にしていた             |
| needs-to-implementation 継続的な理解の維持   | どの要求からどの実装へ変わったかをたどれる                                                          | trace which needs changed into which implementation                              | trace from which need to which implementation a change went                               | 意味: 要求が実装に変わるのではない                        |
| needs-to-implementation 同上・Kata との関係  | 人が確定する（2 か所）                                                                              | a person finalizes it                                                            | a person determines it                                                                    | 訳語: 事実の確定は `determine`（翻訳標準）                |
| needs-to-implementation Kata との関係        | 各概念の役割の詳細は                                                                                | details of the role of each                                                      | details of the role of each concept                                                       | 抜け: 「概念」                                            |
| needs-to-implementation 仕様のアンチパターン | 現場停止                                                                                            | The shop stops                                                                   | Work on site stops                                                                        | 足しすぎ: 「起きる問題」の列に店を具体化していた          |
| orchestrator-skill-guide 項目を進める        | run が待機・失敗で止まったり claim が残ったりしたら                                                 | If a run stops waiting or failing, or a claim remains                            | If a run stops because it is waiting or has failed, or a claim is left behind             | 意味: 「待つのをやめる」と読める                          |
| project-move-guide 安全原則                  | 共有ブランチ（`main` や `develop`）                                                                 | shared branches (`main` or `develop`)                                            | shared branches (such as `main` and `develop`)                                            | 範囲: 例示を限定にしていた                                |
| project-move-guide 専用ブランチの取り込み    | 実行中のブランチ（例: `main`）の履歴だけ                                                            | the running branch                                                               | the branch you are running it on                                                          | 意味: 英語だけでは何が動いているか取れない                |
| project-move-guide 再配置                    | 空白やドットで始まる名前も保持します                                                                | names that contain spaces or start with a dot                                    | names that start with a space or a dot                                                    | 足しすぎ: 原文にない読み分けを補っていた                  |

件数は「実施範囲と結果」の表と同じで、「人が確定する」は 2 か所を 2 件と数えた。

### 5.3. 直さなかった判断

- `前提` の `Premises`（project-move-guide の見出し、needs-to-implementation の表）: 用語集の `premise` に合うので変えない。
- `前提・制約・依存関係` の `Assumptions, constraints and dependencies`: 英語版の rulebook のタイトルは読点が 1 つ多いが、用語集の `englishName` に合うので変えない。
- directory-layout-reference の章名の引用符: 原文はバッククォート、訳は `“ ”`。翻訳標準の「章のタイトルを指すとき」の書き方に合い、見出しとも同じ文字列なので変えない。
- コードブロックの中の日本語のプレースホルダ（`<版>` など）の英訳: 日本語を含む行の訳として扱い、変えない。
- multi-repository-guide の「次の規則で運用します」の箇条書き: 人が守る規則と runner の動作が混ざるが、原文も分けていないので命令形のままにした。

### 5.4. 章の名前と、英語版のない参照先

英語版のある参照先の章名は、すべて見出しと同じ文字列だった（直しは 0 件）。確かめた参照先は、ドキュメント構成ガイド（4 章）、exec 設定ガイド（3 章）、routine 運用ガイド（2 章）、オーケストレーター運用ガイド、ブランチワークフローガイド、登録簿運用ガイド、プロジェクト登録簿 作成ルール、システム設計索引 作成ルール（3 章）と、同じ文書の中の章名である。

章の名前を挙げているが英語版がまだない参照先は次のとおり。英訳が入ったときに見出しと照合し直す。

- multi-repository-guide・project-move-guide: [[specdojo:specdojo-config-reference]]（「`repos`のキー」「リポジトリをまたぐ wikilink」）
- needs-to-implementation-philosophy: [[specdojo:specdojo-philosophy]]（2 章）、[[specdojo:sample-authoring-standard]]（`共通サンプル文脈`）
- deliverables-reference: [[specdojo:sysd-rulebook]]（`全体方針`・`位置づけ`）、[[specdojo:cbt-policy-rulebook]]（`全体方針`）

### 5.5. 翻訳標準に足す決まりの案

2 件以上の文書にあった同じ種類の誤りから、次の案を出す。標準と用語集は変えていない。

- 仕組みの動作を命令形にしない（exec-watch-guide・multi-repository-guide）: 主語のない「〜します」が runner・見張り・CLI の動作を述べるときは、翻訳標準の「規則・手順は命令形」を当てず、主体を書くか受動態にする。読み手が行う手順だけを命令形にする。
- 短い語句の修飾語を落とさない（deliverables-reference・directory-layout-reference・needs-to-implementation-philosophy）: 表のセルやツリーのコメントの「〜一覧」「定期実行〜」「各〜」は、短くするために落とさない。
- 条件の係り先を分ける（orchestrator-skill-guide・job-sequence-guide・multi-repository-guide）: 「A の後の B が〜した場合」「〜したまま」は、条件ごとに節を分け、代名詞でなく名詞で受ける。PJR-480W の案（係り先を一意にする）の再発であり、例として足すとよい。

### 5.6. 原文の側の論点

訳では補わず、原文のとおりにした。原文の見直しの材料として残す。

- project-move-guide「専用ブランチの取り込み」: 「実行中のブランチ」は、何が実行中かが書かれていない（コマンドを流しているブランチの意と読んだ）。
- project-move-guide「元と同じディレクトリ構造へ再配置する」: 「空白やドットで始まる名前」は、空白を含む名前か、空白で始まる名前かを読み分けられない。
- exec-watch-guide「止まった実行に手当てを打つ」: 「設定のキーは〜に書きます」は、説明の所在とも、読み手が書く指示とも読める。
- multi-repository-guide「result によるトレーサビリティ」: 「runner がローカルで統合した行は `not applicable` になります」は、行ではなく `PR` の列を指すと思われる。
- directory-layout-reference のツリー: 「将来の英語ドキュメント用ディレクトリ」「将来: en/ など」は、`docs/en/` に英語版が入った今の状態と合わない。
- deliverables-reference の英語名称の列: 「外部システムI/F一覧」が `External System Interface`（一覧に当たる語がない）、非機能要件が `Non-Functional` と `Non-functional` で揺れている。リンクの表示名「ID・ファイル命名標準」は参照先のタイトルと違う。
- job-sequence-guide: タイトルの下の英語名 `Sequential Job Guide` が、タイトル「順次実行 Job の例」と合わない。

### 5.7. 検証と申し送り

- Prettier は 8 件に実行し、差分は表の桁揃えだけだった。
- `specdojo-docs-lint translation-structure` と Markdown lint は、agent の sandbox でコマンドが承認待ちになり実行できなかった。構造の検査は親の `cli:test-docs`、lint は親の `cli:lint-md-changed` に任せる。用語の warning は道具で出せなかったため、主な語（前提・画面仕様・別リポジトリ構成・統合先・専用ブランチ・見張り・朝報告・つけ残高）を用語集と手で照らした。
- exec-watch-guide が引く朝報告の章名（`2. Stalled` など）は CLI が書く見出しである。英語の報告が実際にこの文言で出るかは確かめていない。CLI の文言の英訳の項目で照合するとよい。
- 英語だけの通読で意味が取れない箇所は残っていない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-480w-i18n-cross-agent-review|レビューの手順の案（PJR-480W）]]
- [[specdojo:translation-standard|翻訳標準]]
- [[specdojo:deliverables-reference|成果物リファレンス]]
- [[specdojo:directory-layout-reference|ディレクトリレイアウトリファレンス]]
- [[specdojo:exec-watch-guide|実行の見張りガイド]]
- [[specdojo:job-sequence-guide|順次実行 Job の例]]
- [[specdojo:multi-repository-guide|複数リポジトリの運用ガイド]]
- [[specdojo:needs-to-implementation-philosophy|要求から実装までの考え方]]
- [[specdojo:orchestrator-skill-guide|オーケストレーターの skill 活用ガイド]]
- [[specdojo:project-move-guide|プロジェクト移行ガイド]]
