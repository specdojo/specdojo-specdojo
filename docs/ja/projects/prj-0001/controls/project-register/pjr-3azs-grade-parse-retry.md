---
specdojo:
  id: prj-0001:pjr-3azs-grade-parse-retry
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-18T13:32:03Z"
  due_on: "2026-12-24"
---

# PJR-3AZS 採点の agent の出力が読み取れなかったとき、その文書だけを自動でやり直す

## 1. 概要

grade run で agent の出力の形が崩れて読み取れなかった（$analysis の marker の誤りなど）とき、その文書だけを 1 回やり直す。

## 2. 入力

- 版の計画（indie、2026-12-18）: 0.19.0 に含める。期限は 12/24。
- 2026-12-18 の採点で、job-sequence-guide・id-and-file-naming-standard・docs-structure-guide が unexpected END VIEWPOINT marker などで失敗し、単独でやり直すとどれも pass だった。

## 3. 完了条件

- `grade run` で、agent の出力が読み取れなかった（`$analysis` の marker の誤りなど、出力の形の崩れ）ときに、その文書だけを 1 回やり直す。やり直しの回数の上限は 1 回とし、設定できるようにするかを決めて記録する。
- やり直すのは出力の形の崩れだけにする。agent の失敗（rate limit・時間切れ・起動の失敗）、観点の誤り（`unknown or non-applicable viewpoint`）など、やり直しても同じになる失敗はやり直さない。見分け方を対応結果に書く。
- やり直したことと、その理由（最初の崩れの 1 行）を、run の記録とログに残す。やり直しても読み取れなければ、今と同じく失敗として数える。
- `--worktree` と `--in-place` の両方で動く。`--parallel` のときも、ほかの文書の採点を止めない。
- 単体テストを足す: 崩れた出力の後に正しい出力でやり直して記録される、2 回とも崩れたら失敗、やり直さない種類の失敗はやり直さない。
- `docs/ja/specdojo/references/command-reference.md` の `grade run` の説明を直す。`CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に文案を書く。
- 型検査・テスト・lint は親の検証で通す。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
