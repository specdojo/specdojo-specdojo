---
specdojo:
  id: prj-0001:pjr-m53w-release-prep-register-update-docs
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
  registered_at: "2026-12-11T13:36:08Z"
  due_on: "2026-12-12"
  completed_at: "2026-12-11T14:00:33Z"
  conclusion: register update の新しいオプションを、オーケストレーターの本文と 3 つの skill（写しは orchestrator:sync で生成）・CHANGELOG に反映し、update が設定のキーの書き方（repos[].・projects[].）の行も設定の手直しとして示すようにした（cli 8b17d68 ほか）
  derived_from:
    - PJR-5P8Q
  commit_type: docs
---

# PJR-M53W リリースの前に register update の新しいオプションを skill・オーケストレーターの本文・CHANGELOG・update に反映する

## 1. 概要

PJR-5P8Q の --work-row・--work-add・--append-file を配る skill とオーケストレーターの本文に書き、CHANGELOG の Unreleased の不足を足し、update が新しい設定のキーの行を設定の手直しとして示すようにする

## 2. 入力

- 利用者の判断（2026-12-11）: 次の版（specdojo 0.16.0・@specdojo/docs-site 0.11.0）を出す前に行う。update の判定は案 B（CHANGELOG に書くことに加え、判定の語に設定のキーの書き方を足してテストする）
- cli の .agents/skills/・.claude/・.codex/・.opencode/・.github/agents/ は executor が変えられない保護された設定。lefthook の orchestrator-sync が SSOT（.agents/specdojo-orchestrator.agent.md）と templates/agent-skills/ の変更からこれらの写しを生成するため、本文と skill の変更は案を個票に書き、反映はオーケストレーターが行う

## 3. 完了条件

- オーケストレーターの本文の SSOT `cli:.agents/specdojo-orchestrator.agent.md` の「登録簿（register）の使い方」に、個票の作業内容の表の行は `register update --work-row <No>`（`--work-status`・`--work-memo` など）と `--work-add` で、対応結果などの節への追記は `--section <名前> --append-file <path>`（または `--append`）で行い、節を丸ごと差し替える（`--section-file`）のは完了条件のように節全体を書き直すときに限る、と書く。変えた本文の全文の案（差し替える段落と足す段落）を個票の対応結果に書く。SSOT と写しのファイルは executor が変えない（lefthook の orchestrator-sync が保護された写しを生成するため）。
- 配る skill の原本 `cli:templates/agent-skills/` の次の 3 つについて、足す文の案を対応結果に書く。ファイルは executor が変えない。
  - `specdojo-close-check`: close の前に作業内容の表の行を done にする、または理由をメモに残すときは `--work-row` を使う。
  - `specdojo-exec-in-session`: 対応結果への書き込みは `--append-file` で追記する。
  - `specdojo-criteria-writing`: 作業内容の表に行を足すときは `--work-add` を使う。完了条件の差し替えは今までどおり `--section-file`。
- `cli:CHANGELOG.md` の `[Unreleased]` に、まだ書かれていない次の事項を利用者の目線で足す。既存の行の書き方に合わせる。
  - `register update` の `--work-row`・`--work-title`・`--work-owner`・`--work-status`・`--work-memo`・`--work-add`・`--append`・`--append-file`（PJR-5P8Q）。
  - 修正: 登録簿の event のファイルの schema のパス（PJR-VYYF）、cli を変えない run で specdojo-cli の develop に空の merge が積まれる件（PJR-F8KT）。
  - `@specdojo/docs-site` の `SPECDOJO_DOCS_PRODUCT_REPOS`・`SPECDOJO_DOCS_PRODUCT_LABEL`・`SPECDOJO_DOCS_PROJECT_SITE_URL`（PJR-2TQS・PJR-PH4E）。
  - 既存の `repos[].preview_branch`・`repos[].commit_body`・`repos[].rerun_commit` の行は、設定ファイル名 `specdojo.config.json` を含む書き方に直す。
- `specdojo update` が CHANGELOG から設定の手直しに関わる行を示す判定（`cli:src/update/version.ts` の `CONFIG_CHANGELOG_TERMS`）が、設定ファイル名を書き忘れた行でも、`repos[].` などの設定のキーの書き方を含む行を拾うようにする。拾う書き方と理由をコメントに書き、`cli:tests/src/update/version.test.ts` に、キーだけを書いた行を拾う場合と、設定に関係しない行を拾わない場合を足す。
- 親の検証で `typecheck`・`lint-ts`・`test-unit`・`test-integration`（cli）と文書の検査が通る。

## 4. 作業内容

| No  | 作業                                                               | 担当                  | 状態 | メモ                                                                                                                                                               |
| --- | ------------------------------------------------------------------ | --------------------- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | CHANGELOG を足し、update の判定の語とテストを足す                  | executor              | done | `cli:CHANGELOG.md`・`cli:src/update/version.ts`・テストを変更                                                                                                      |
| 2   | オーケストレーターの本文と 3 つの skill の文の案を対応結果に書く   | executor              | done | 案は対応結果の「文の案」に記載                                                                                                                                     |
| 3   | 案を SSOT と原本へ反映し、写しを生成して cli の develop へ取り込む | specdojo-orchestrator | done | 案を SSOT と .agents/skills/ に反映し、orchestrator:sync で 17 ファイルを生成（cli 8b17d68）、develop へ取り込んだ。update と同期のテスト 62 件が通った（未 push） |

## 5. 対応結果

### 5.1. 実施内容

- `cli:CHANGELOG.md` の `[Unreleased]` に次を足した。
  - `register update` の `--work-row`・`--work-title`・`--work-owner`・`--work-status`・`--work-memo`・`--work-add`・`--append`・`--append-file`（PJR-5P8Q）。
  - `@specdojo/docs-site` の `SPECDOJO_DOCS_PRODUCT_REPOS`・`SPECDOJO_DOCS_PRODUCT_LABEL`・`SPECDOJO_DOCS_PROJECT_SITE_URL`（PJR-2TQS・PJR-PH4E）。
  - 不具合修正の節に、event の schema のパス（PJR-VYYF）と空の merge（PJR-F8KT）。
  - 既存の `repos[].preview_branch`・`repos[].commit_body`・`repos[].rerun_commit` の行に `specdojo.config.json` を書き足した。
- `cli:src/update/version.ts` の `CONFIG_CHANGELOG_TERMS` に `repos[].` と `projects[].` を足し、拾う理由をコメントに書いた。
- `cli:tests/src/update/version.test.ts` に、キーだけを書いた行を拾い、設定に関係しない行を拾わないテストを足した。
- `--work-add` の引数の詳細は CHANGELOG に書いていない。実装を確かめて直す余地がある。

### 5.2. 文の案

SSOT と skill の原本は executor が変えない。オーケストレーターが反映する。

オーケストレーターの本文 `cli:.agents/specdojo-orchestrator.agent.md` の「登録簿（register）の使い方」で、「起票後は個票を開き、`概要` / `完了条件` / `作業内容` を埋める。…」の段落の後に次の段落を足す。

```text
個票の手直しは、変える範囲に合う方法で行う。作業内容の表の行は `register update --work-row <No>` で選び、`--work-status`・`--work-memo`・`--work-title`・`--work-owner` で直す。行を足すときは `--work-add` を使う。対応結果などの節へ書き足すときは `--section <名前> --append-file <path>`（短ければ `--append <本文>`）で追記する。節を丸ごと差し替える `--section-file` は、完了条件のように節全体を書き直すときに限る。
```

`specdojo-close-check` の「確かめた結果、…」の項の後に足す。

```text
- close の前に、作業内容の表の行を `done` にする、または `done` にできない理由をメモに残すときは、`register update --work-row <No> --work-status <状態> --work-memo <メモ>` を使う。表全体を差し替えない。
```

`specdojo-exec-in-session` の手順 `個票の対応結果に、…を書く` の項に足す。

```text
   対応結果への書き込みは、既存の記述を消さないよう `register update --section 対応結果 --append-file <path>` で追記する。
```

`specdojo-criteria-writing` の手順 3 の後に足す。

```text
作業内容の表に行を足すときは `register update --work-add` を使う。完了条件の差し替えは今までどおり `--section 完了条件 --section-file <path>` で行う。
```

### 5.3. 残課題

- 作業内容の行 3: 上の案を SSOT と原本へ反映し、lefthook の orchestrator-sync で写しを生成して cli の develop へ取り込む（オーケストレーター）。

## 6. 関連ドキュメント

- `prj-0001:pjr-index`
