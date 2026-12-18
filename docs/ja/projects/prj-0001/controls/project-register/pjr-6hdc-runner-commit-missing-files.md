---
specdojo:
  id: prj-0001:pjr-6hdc-runner-commit-missing-files
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-18T22:58:16Z"
  due_on: "2026-12-24"
  block_reason: "integrate failed: cli: cli: commit failed: test: FAIL  /unit/ tests/src/shared/git-environment-isolation.test.ts > git 起動の環境隔離 > TypeScript から git を起動する箇所はすべて gitEnvironment() を使う; tests/fixtures/d.ya…"
  derived_from:
    - PJR-E360
---

# PJR-6HDC run が、commit に入らなかった変更を見つけて止まるようにし、生成した写しを commit に入れる

## 1. 概要

PJR-E360 の直し。統合の commit に executor の変更が入らなかった（commit の hook が戻した）ときに success にせず止める。cli の hook が生成した skill の写しを commit に入れ、写しだけを直すと消えることを executor に知らせる。

## 2. 入力

- 版の計画（indie、2026-12-19）: 0.19.0 に含める。期限は 12/24。完了条件は indie が承認した（2026-12-19）。

## 3. 完了条件

- `exec run` の統合で、commit-targets に挙げた（executor が変えた）ファイルのうち、統合した commit に入らなかったものがあれば、run を success にせず `waiting` で止め、`block_reason` に入らなかったファイルと、commit の hook が戻した見込みであることを書く。
- 変更が全部消えて commit が空になったときも同じく止める。commit-targets が空で、変更が無いことが正しい run（調べるだけの run など）は今までどおり success にする。
- cli の pre-commit の `orchestrator-sync` が作り直した写し（`templates/agent-skills/**` など）も commit に入るようにする（`stage_fixed` が写しを足さない件）。直し方（hook の glob や、生成した写しを `git add` する処理）は決めて記録する。lefthook.yml は保護された設定のため、案を個票の対応結果と報告の `handoff` に書き、反映はオーケストレーターが indie の承認のもとで行う。
- 正本が保護された設定で、写しだけを executor が直した場合（PJR-FDW3 の形）は、写しの変更が正本から作り直されて消えることを、run の前の検査か plan の注意で executor に知らせる。どちらにするかは決めて記録する。
- 単体テストを足す（commit に入らなかったファイルがあるとき・空の commit のとき・変更が無いのが正しいとき）。runner の動きを変えるため、統合の後に実際の `exec run --register` を 1 回流して確かめる（オーケストレーターが行う）。
- `CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に文案を書く。型検査・テスト・lint は親の検証で通す。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
