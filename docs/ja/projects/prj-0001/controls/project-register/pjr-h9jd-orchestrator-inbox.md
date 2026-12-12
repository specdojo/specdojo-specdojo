---
specdojo:
  id: prj-0001:pjr-h9jd-orchestrator-inbox
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: review
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-12T14:46:13Z"
  derived_from:
    - PJR-9C2B
  commit_type: feat
---

# PJR-H9JD project 間の受信箱と受け手のオーケストレーターの起こし方を作る（9C2B の B）

## 1. 概要

よそから来た未処理の項目を一覧にし、routine で受け手のオーケストレーターを非対話で起こして仕分け（question・handoff の起票、優先度の案）だけをさせる。autopilot の承認と close は人に残す

## 2. 入力

- PJR-9C2B の決定（2026-12-12、indie）: B から始め C（統括）を目標に段階的に進める。この todo は B にあたる
- 受け手に許すのは仕分け（question・handoff の起票、優先度の案）だけ。実行の承認（autopilot）と close は人に残す
- 統括の権限・上限・名簿の名前は B を回した後に別の decision で決めるため、この todo では入れない
- 受信箱の判定（よそから来た・未処理）の定義、コマンドと生成物の名前は executor が設計して個票の対応結果に記録してよい

## 3. 完了条件

- 受信箱の一覧: `register build` が、よそから来た open の項目のうち受け手の側でまだ仕分けていないものの一覧を生成する。「よそから来た」「仕分け済み」の判定の定義は executor が決め、理由を個票の対応結果に記録する。
- 仕分けの起動: 受信箱の項目について受け手のオーケストレーターの agent を非対話で起動する specdojo のコマンドを足す。routine の `action.kind: specdojo` から起動でき、件数の上限と `--dry-run` を持つ。
- 許す操作の制限: 起動した agent に許す登録簿の操作は、question・handoff の起票と、優先度の案を個票に書くことだけとする。autopilot の付与、状態遷移（close など）、成果物と `src` の変更はコマンドの側で拒否し、拒否を単体テストで確かめる。
- 仕分け済みの記録: 仕分けたことを event に残し、次の回の受信箱に出さない。同じ項目を二重に仕分けないことを単体テストで確かめる。
- routine の例: 配布する routine の例を、既定で `enabled: false` にして足す。prj-0001 の routine の定義は変えない。
- 保護された設定: agent の定義・名簿・exec-defaults に足すものが要る場合は、ファイルを変えず、案を個票の対応結果に書く。pipeline では報告の `handoff` にも書く。反映は利用者の承認のもとで行う。
- 文書: 登録簿運用ガイドとコマンドリファレンスに、受信箱の一覧・起動のコマンド・許す操作の範囲・routine の例を書く。
- 検査: 型検査・lint・単体テストを流し、親の検証を通す。
- CHANGELOG: `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作って区分と行の文案を書く。利用者への影響が無ければ『なし』と書く。

## 4. 作業内容

| No  | 作業                                     | 担当                  | 状態 | メモ                                                                                                                                                                                                                                                                                                 |
| --- | ---------------------------------------- | --------------------- | ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 受信箱の判定と一覧を設計して作る         | DEV                   | done | 判定の定義と理由は対応結果の「受信箱の判定」。`register build` が `generated/pjr-inbox.md` を作る                                                                                                                                                                                                    |
| 2   | 仕分けのコマンドと、許す操作の制限を作る | DEV                   | done | `orchestrator inbox-triage` と `register triage`。拒否と二重の仕分けの防止を単体テストで確かめた                                                                                                                                                                                                     |
| 3   | routine の例と文書を書く                 | DEV                   | done | cli の `templates/routines/rtn-orchestrator-inbox-triage.yaml`（`enabled: false`）、登録簿運用ガイド・コマンドリファレンス                                                                                                                                                                           |
| 4   | 検査と親の検証                           | DEV                   | done | 型検査・ESLint・markdownlint・関係する単体テスト（40 ファイル 717 件）を executor で通した。全体の検査は親の検証で流す                                                                                                                                                                               |
| 5   | 実物での確かめと close                   | specdojo-orchestrator | open | 2026-12-13 orchestrator: 差分・対応結果・親の検証（typecheck・unit・integration・docs・validate:schema など全通過）を確かめた。実物の仕分けは、event の新しい値（triage・origin_project）を今の CLI が読めないため、この変更を含む版を出して prj-0001 の CLI をそろえ、名簿の agent を決めてから行う |

## 5. 対応結果

### 5.1. 実施内容

cli リポジトリに次を足した。agent には案だけを返させ、登録簿へ書くのはコマンドだけにする設計とした（見張りの診断 `watch.diagnosis` と同じ形）。

- 起票元の記録: add event に任意の `origin_project` を足した（`src/register/events.ts`、`register-events.schema.yaml`）。`register add --project <別の project>` は、起票した側の project（今のブランチまたは `current_project` から求める）を自動で残す。`--origin-project <id>` で明示もできる。受け手自身の ID は残さない。外部の project（`external_projects`）への起票は、相手の SpecDojo が `MINIMUM_EXTERNAL_ORIGIN_VERSION`（0.17.0）以上のときだけ `--origin-project` を渡し、古い相手には渡さずに警告する。
- 受信箱の一覧: `src/register/inbox.ts` と template `pjr-inbox-template.md` を足し、`register build` が `generated/pjr-inbox.md`（ID・起票元・分類・優先度・担当・登録日・タイトル、起票の古い順）を作る。登録簿一覧 template の派生ビューの一覧と、`pjr-rulebook` の生成物の表にも足した。
- 仕分けの記録: `register triage --id <ID> --note <理由> [--priority-proposal high|medium|low] [--created <ID>:question|handoff] --by <actor>` を足した（`src/register/triage-command.ts`）。個票の「入力」に `仕分け（日付、担当）: 優先度の案は …（今は …）。理由: …。起票: …` の 1 行を足し、新しい event の action `triage` を残す。状態・`priority`・autopilot は変えない。
- 仕分けの起動: `orchestrator inbox-triage [--by <agent>] [--max-items 3] [--timeout-seconds 600] [--exec-defaults <path>] [--dry-run]` を足した（`src/orchestrator/inbox-triage.ts`）。受信箱の古い順に上限まで選び、項目ごとに名簿の agent を exec-defaults の起動コマンドで非対話に起こし、個票を標準入力で渡す。agent は `<inbox-triage>` の JSON で案を返し、コマンドが `register add --type question|handoff --from <項目> --commit` と `register triage --commit` に変えて記帳する。同時起動は `exec/.locks/inbox-triage` のロックで防ぐ。
- 許す操作の制限（コマンドの側の拒否）:
  - `--by` は名簿の読み取り専用の agent（`mode: review`）に限る。編集の agent・人・無効な agent は起動前に拒否する。
  - 案の項目は `id`・`priority_proposal`・`note`・`questions`・`handoffs` だけを許す。autopilot・状態遷移（`status`・`close` など）・`priority`・成果物や `src` の変更（`edits`・`files`・`src`・`patch` など）・コマンドの実行・知らない項目を含む案は、その項目ごと拒否して何も記帳しない。question・handoff はそれぞれ 3 件まで、項目は `title`・`description` だけ。
  - agent の実行の前後で `git status` を比べ、新たに変わったファイルがあれば何も記帳せず、残りの項目も止める。
  - `register triage` の `--created` は question と handoff だけを受け付ける。
- 二重の仕分けの防止: `register triage` は、受信箱に無い項目（よそから来ていない・`open` でない・`triage` event がある）を終了コード 1 で拒否する。
- routine の例: `templates/routines/rtn-orchestrator-inbox-triage.yaml`（`action.kind: specdojo`、毎朝 7 時、`lease: true`、`enabled: false`、`--by "<review-agent>"` は置き換える前提）。prj-0001 の routine の定義は変えていない。
- 文書: 登録簿運用ガイドに「よその project から来た項目を仕分ける（受信箱）」の節、コマンドリファレンスの register の章に `register triage`・`--origin-project`・受信箱の説明、orchestrator の章に `orchestrator inbox-triage` の説明とオプションの表を足した。
- テスト: `tests/src/register/inbox.test.ts`（判定・schema・起票元の記録・`register triage` の記録と二重の仕分けの拒否・受信箱に無い項目の拒否）、`tests/src/orchestrator/inbox-triage.test.ts`（autopilot・状態遷移・`priority`・成果物と `src` の変更・知らない項目・件数超過の拒否、作業ツリーの変化の検出、agent の選び方、routine の例の読み込み）を足し、`tests/src/register/register.test.ts` の生成ビューの一覧に `pjr-inbox.md` を足した。

### 5.2. 受信箱の判定

- よそから来た: add event の `origin_project` が受け手と違う project を指す項目。加えて、`derived_from` が別の project の項目（`<project>:PJR-XXXX`）を指す項目も含める。
  - 理由: 今の event の `actor` は受け手の名簿で解決されるため、どの project から来たかを示さない（prj-0001 の event を調べ、起票元を示す記録が無いことを確かめた）。起票の時点で起票元を残すのが確実なため、add event に記録を足した。個票の frontmatter ではなく event に置いたのは、起票の事実として後から書き換えないため。
  - `derived_from` も見るのは、記録を足す前の起票と、`--from <別の project>:PJR-XXXX` で起票した項目を拾うため。prj-0001 の現在の個票には、この形の `derived_from` は無かった。
- 仕分け済み: event に action `triage` が 1 件でもある項目。`open` でない項目も載せない。
  - 理由: 仕分けたことは `register triage` の event に必ず残るため、event だけで判定でき、別の状態ファイルが要らない。同期の専用ブランチでも event は統合される。
- 名前: 一覧は `generated/pjr-inbox.md`（文書 ID `<project-id>:pjr-inbox`）、記録は `register triage` と event の action `triage`、起動は `orchestrator inbox-triage`、routine の例は `rtn-orchestrator-inbox-triage`。既存の `pjr-handoffs.md`・`orchestrator watch-scan` の命名に合わせた。

### 5.3. 確認結果

- executor で、cli の型検査（`tsc --noEmit` を src と tests の設定で）、変えた TypeScript の ESLint（既存の関数の長さの警告 1 件のみ）、変えた Markdown の markdownlint、Prettier の整形を通した。
- 単体テストは、足した 2 ファイル（23 件）と、`tests/src/register`・`tests/src/orchestrator`・`tests/src/routine`（40 ファイル 717 件）、`tests/src/shared/command-stability.test.ts` を通した。全体の型検査・lint・単体テスト・統合テスト・文書テストは親の検証で流す。
- 実際の agent を起こしての確かめ（作業内容の 5）は executor では行っていない。

### 5.4. 保護された設定の案

ファイルは変えていない。反映は利用者の承認のもとで行う。

- 名簿（`.specdojo/agent-members.yaml`）: 仕分けに使う読み取り専用の agent が要る。`mode: review` の既存の agent（例えば reviewer の agent）をそのまま `--by` に使えるが、受け手のオーケストレーターとして使う agent の名前と権限は PJR-9C2B の後続の decision で決める（この todo では足さない）。
- exec-defaults（`.specdojo/exec-defaults.yaml`）: 足すものは無い。`--by` と件数は routine の `args` で渡す。既定の agent を設定で持たせる場合は、`watch.diagnosis.by` と同じ形の `inbox.triage.by` を足す案がある。
- routine: prj-0001 で使う場合は、例を `docs/ja/projects/prj-0001/routines/` へ写し、`--by` を決めた agent に置き換えて、有効にするかを人が決める。

### 5.5. 残課題

- 実物での確かめと close（作業内容の 5）: 名簿の agent を決めた後、受信箱に項目がある状態で `orchestrator inbox-triage --dry-run`、続けて 1 件だけの実行を行い、question・handoff の起票と仕分けの 1 行、受信箱から外れることを確かめる。
- `MINIMUM_EXTERNAL_ORIGIN_VERSION` は、この変更を含む次の版を 0.17.0 と仮定した。版の番号が違う場合は合わせる。外部の project からの起票で起票元が残るのは、受け手の SpecDojo がその版になってから。
- event の action `triage` と `origin_project` は、この変更より前の SpecDojo では未知の値として event の検証に落ちる。prj-0001 の event を古い CLI で読む場所（他のリポジトリの古い版など）があれば、版を揃えてから使う。
- 英語の文書（`docs/en/specdojo` の `pjr-rulebook`・`pjr-index-template`・登録簿運用ガイド・コマンドリファレンス）は直しておらず、英語の受信箱の template も無い。登録簿の template は日本語版に固定されているため生成には影響しないが、翻訳は古くなる。
- agent が書き込んでも、git の管理外（`.gitignore` の対象）のファイルの変化は検出しない。agent を読み取り専用（`mode: review`）に限ることを主な防ぎとしている。

### 5.6. CHANGELOG に書く事項

- 区分: Added
- 文案: project 間の受信箱を足した。`register add --project <別の project>` は起票元を add event の `origin_project` に残し、`register build` はよその project から来た未仕分けの `open` の項目を `generated/pjr-inbox.md` に一覧する。`orchestrator inbox-triage` は読み取り専用の agent を非対話で起こし、question・handoff の起票と優先度の案だけを記帳する（autopilot・状態遷移・成果物と `src` の変更は拒否する）。仕分けは `register triage` で個票の入力と `triage` event に残り、同じ項目を二重に仕分けない。配布物に routine の例 `templates/routines/rtn-orchestrator-inbox-triage.yaml`（既定 `enabled: false`）を足した（PJR-H9JD）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-9c2b-cross-orchestrator-coordination]]: この todo の元の決定（B から始め C を目標にする）。
- [[specdojo:register-operation-guide|登録簿運用ガイド]]: 「よその project から来た項目を仕分ける（受信箱）」を足した。
- [[specdojo:command-reference|コマンドリファレンス]]: `register triage`・`--origin-project`・`orchestrator inbox-triage` を足した。
- [[specdojo:pjr-rulebook|プロジェクト登録簿 作成ルール]]: 生成物の表に `generated/pjr-inbox.md` を足した。
