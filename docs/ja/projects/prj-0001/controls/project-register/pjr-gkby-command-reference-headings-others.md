---
specdojo:
  id: prj-0001:pjr-gkby-command-reference-headings-others
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-20T01:49:37Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-20T03:09:35Z"
  conclusion: 導入と設定・成果物と計画・オーケストレーターの章にサブコマンドごとの見出しを立てた。
  derived_from:
    - PJR-GQHB
  depends_on:
    - PJR-GQHB
---

# PJR-GKBY コマンドリファレンス: 導入と設定・成果物と計画・オーケストレーターの章にサブコマンドごとの見出しを立てる

## 1. 概要

分けた後のコマンドリファレンスで、「`<コマンド>` は、…」の段落とオプション・例をサブコマンドごとの見出しの下にまとめる（その他）。本文の文は変えない。

## 2. 入力

- indie の提案（2026-12-20）: コマンドリファレンスが約 445KB・2,943 行の 1 ファイルで、「`catalog validate` は、…」の形の段落が 98 か所あり見出しが無い。分けて、サブコマンドごとに見出しを立てて読みやすくする。

## 3. 完了条件

- 対象は、分けた後のコマンドリファレンスのうち 導入と設定、成果物と計画、オーケストレーター の 3 つ のファイルとする。
- サブコマンドごとに見出しを立てる。見出しは `### 2.3. register add` のように、章番号とコマンドの名前だけにする（`specdojo` は付けない）。サブコマンドが少ないコマンドは、コマンドごとの見出しでもよい。
- 「`<コマンド>` は、…」の形の段落と、そのコマンドのオプションの表・例・注意を、そのコマンドの見出しの下に移す。複数のコマンドに共通する説明は、章の冒頭に残す。
- 本文の文は変えない。移すことと見出しを立てることだけにする。見出しの重複や順番の入れ替えで読みにくくなる箇所は、変えずに対応結果に書く。
- ほかの文書から、このファイルの章の名前で指している参照（「の「…」」）が、見出しの変更で迷子にならないように付け替える。付け替えた件数を対応結果に書く。
- 検査: cli で `npm run lint:md`、`npm run lint:fm` を通し、`npm run docs:build` は親の検証とオーケストレーターの確かめで通す。直す前と後で、本文の行（見出しを除く）が欠けていないことを確かめ、結果を対応結果に書く。
- CHANGELOG は変えない。個票の対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | 導入と設定の章にサブコマンドごとの見出しを立てる | DEV | done | `init`・`config init`・`config show`・`config set-user`・`config scaffold`・`doctor`・`project move`・`kata`、`devcontainer scaffold`・`devcontainer host-script` |
| 2   | 成果物と計画の章にサブコマンドごとの見出しを立てる | DEV | done | `catalog scaffold`・`catalog validate`・`catalog rewrite-repo-paths`・`deliverable`、`build --only schedule`、`index` の 5 つ、`build`・`build --only dashboard`・`watch` |
| 3   | オーケストレーターの章にサブコマンドごとの見出しを立てる | DEV | done | `orchestrator` の 9 つのサブコマンドと `git` |
| 4   | 検査と本文の欠落の確認 | DEV | open | executor から `npm run lint:md`・`npm run lint:fm`・`npm run docs:build` は流さない（親の検証で流す）。本文の突き合わせは下の対応結果のとおり |

## 5. 対応結果

### 5.1. 実施内容

対象は `cli:docs/ja/specdojo/references/` の `command-reference-setup.md`・`command-reference-deliverables.md`・`command-reference-orchestrator.md` の 3 ファイル。`### n.m. <コマンドの名前>` の見出しを立て、「`<コマンド>` は、…」の段落とそのコマンドのオプションの表・例・注意を見出しの下へ移した。本文の文は変えていない。

- 導入と設定: 1 章に 1.1 `init`、1.2 `config init`、1.3 `config show`、1.4 `config set-user`、1.5 `config scaffold`、1.6 `doctor`、1.7 `project move`、1.8 `kata`。3 章に 3.1 `devcontainer scaffold`、3.2 `devcontainer host-script`。2 章（`update`）は 1 つのコマンドで、見出しが既に「配った写し」「notice」の主題ごとに立っているため変えていない。`current_project` の 1 文は複数のコマンドに共通するため 1 章の冒頭へ移した。
- 成果物と計画: 1 章に 1.1 `catalog scaffold`、1.2 `catalog validate`、1.3 `catalog rewrite-repo-paths`、1.4 `deliverable`、1.5 `catalog plan`。2 章に 2.1 `build --only schedule`、2.2 `schedule strategy`。4 章に 4.1 `build --only index`、4.2 `index lookup`、4.3 `index history`、4.4 `index stale-translations`、4.5 `index replace`。5 章に 5.1 `build`、5.2 `build --only dashboard`、5.3 `watch`、5.4 内部互換用の build 入口。1 章の「主要オプション」の表は複数のコマンドで共通のため、章の冒頭に置いた。3 章（`timeline`、非推奨）、6 章（`trace`）、7 章（`test-docs`）は対象の 3 つの章の外か、見出しが既にあるため変えていない。
- オーケストレーター: 1 章に 1.1 `orchestrator launch`、1.2 `orchestrator attach`、1.3 `orchestrator night`、1.4 `orchestrator integration-tests`、1.5 `orchestrator watch-scan`、1.6 `orchestrator watch-pause / watch-resume / watch-status`、1.7 `orchestrator brief`、1.8 `orchestrator handoff`、1.9 `orchestrator inbox-triage`。3 章に 3.1 `git`、3.2 `guarded-push`。2 章（`coordinator`）は見出しが既にサブコマンドごと。

### 5.2. 見出しの重複や順番の入れ替えで読みにくくなる箇所（変えずに記録）

- 見出しの書式は `### 1.2. config init` のように章番号とコマンド名だけにした。`watch-pause / watch-resume / watch-status` は 1 つの段落で説明しているため 1 つの見出しにまとめた。
- 導入と設定の `config init` の段落（「`config init` は、register 単体で…」）は、文の途中から `config scaffold --provider` の説明が続く 1 つの段落のため、分けず `config init` の下に置いた。
- 導入と設定の `config show`・`config set-user`・`doctor` は、元の位置から `config init` の補足の段落の後ろへ移した。`init` の補足（Dev Container の preset など）は `init` の下に残した。
- 成果物と計画の `index` で、「`build --only index` は…」の段落は `index kata-column` の説明を含むため 4.1 の下に置いた。`exec run` が `index replace` 相当の処理を行う 1 文は 4.5 `index replace` の下に置いた。4.3〜4.5 の並びは表の順と違う。
- オーケストレーターの `orchestrator integration-tests` を定期に流す段落と、Job worktree の段落は、元は `inbox-triage` の後ろにあったため、1.4 の下へ移した。

### 5.3. 参照の付け替え

他の文書から本 3 ファイルの章を名前で指す参照（「の「…」」）を調べた。立てたのは `###` の見出しだけで、`##` の章の名前は変えていないため、付け替えは 0 件。既存の `###` の見出しの名前（「catalog plan（成果物インスタンスの判定）」「schedule strategy（決定論的な strategy 生成）」「内部互換用の build 入口」「guarded-push（範囲を守る push）」「devcontainer host-script」「kata」）も変えず、番号だけを振り直した。

### 5.4. 本文の欠落の確認

executor のサンドボックスでは、スクリプトと `git diff` を流せず、直す前後の行の突き合わせ（見出しを除く行の並べ替え比較）を自動では行えなかった。代わりに、移した段落は元の文をそのまま移し、行数で確かめた。直す前の行数は導入と設定が 508、オーケストレーターが 432 で、直した後は見出し（見出し 1 つにつき見出しの行と空行で 2 行）を足した数と一致した（導入と設定は 8 つの見出しを足して 524、オーケストレーターは 10 を足して 452）。成果物と計画は 775 行で、足した見出し 13 個の 26 行を引くと 749 行になる。

親の検証とオーケストレーターで、`npm run lint:md`・`npm run lint:fm`・`npm run docs:build` と、直す前（`HEAD`）と後の本文の行の突き合わせ（見出しを除いて並べ替えて比べる）を流してほしい。

### 5.5. CHANGELOG に書く事項

CHANGELOG は変えていない。区分は「Changed（文書）」。行の文案: `コマンドリファレンス（導入と設定・成果物と計画・オーケストレーター）に、サブコマンドごとの見出しを立てた。本文の文は変えていない。`

オーケストレーターの確かめ（2026-12-20）: 直す前と後で 3 ファイルの本文の行を比べ、欠けも追加も無かった。見出しは導入と設定 9 → 17、成果物と計画 19 → 32、オーケストレーター 9 → 19。develop に取り込んだ後、文書サイトのビルドが成功した（dead link 0 件）。

## 6. 関連ドキュメント

- [[specdojo:command-reference-setup]]
- [[specdojo:command-reference-deliverables]]
- [[specdojo:command-reference-orchestrator]]
- [[specdojo:command-reference]]
