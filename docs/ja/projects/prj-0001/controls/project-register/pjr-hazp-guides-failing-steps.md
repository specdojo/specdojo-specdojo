---
specdojo:
  id: prj-0001:pjr-hazp-guides-failing-steps
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-25T04:06:03Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-TZA8
  commit_type: docs
  commit_scope: guides
---

# PJR-HAZP ガイドの、案内どおりに操作すると失敗する説明を直す

## 1. 概要

再開のコマンド・agent の定義の例・Quick Start の前提・実行場所の条件の、実装と合わない説明を直す

## 2. 入力

- 利用者は不在の間も自律的に進めることを指示している。方針の判断が要らない直しは、オーケストレーターの判断で起票して進める。変更は `cli` の feature ブランチに入れる。
- 直した後の版を、前回の指摘を見せずに採点した結果（run は `regrade-1225-m1`）のうち、案内どおりに操作すると失敗する、または実装の動きと違うもの。文書の分割や言い直しの指摘は含めない。

- `exec-operation-guide.md`
  - F009: 登録簿の項目の再開のコマンドに `--worktree` が無い所がある。実装は worktree の指定が無い `--resume` をエラーにする。
  - F010: 失敗の対応表が `exec resume --task` と `exec release` だけを案内し、登録簿の項目で使うコマンドが無い。
- `exec-config-guide.md`
  - F001: `copilot` の member を `disabled: true` で定義すると書くが、`templates/init-agent-members.yaml` が作る member には `disabled` が無い。
  - F006: 「エージェントの定義」の最初の member の例に `mode`・`model`・`version` が無く、本書の opencode の `command_template` では起動できない。
  - F009: member の `effort` は起動のコマンドの展開に使われないのに、定義すれば効くように読める。
- `quick-start-guide.md`
  - F005: 個票を編集した後に commit せず `register close --commit` を流すと止まるが、commit する手順が無い。
  - F007・F008・F017: 4 章の前提の `exec-defaults.yaml` と agent の名簿は、対話式の `init` では作られない。`init --exec` などの作り方が、使う前の章に無い。
- `specdojo-overview-guide.md`
  - F001・F007: 登録簿の実行で runner が commit・統合するのは worktree で実行したときだけで、`in-place` では作業ツリーに残る。実行場所の条件が書かれていない。

## 3. 完了条件

- 「入力」の指摘を 1 件ずつ、本文・実装・正本の文書と照らし、当たる・一部だけ当たる・外れるのどれかを対応結果の表に書く。当たるものだけを直す。前回までの直しと逆向きの変更はしない。
- 直した所の説明・例・コマンドが、今の実装（`cli` の `src/`・schema・配布の原本）と正本の文書に合う。例は、書いたとおりに使って検証に通るかを、手元でできる範囲で確かめる。
- 次のものは直さず、選択肢とお勧めの案を付けて対応結果の「判断が要るもの」に書く: 事実や方針を新しく決めないと直せないもの、型の決まりを変えるもの、文書を分ける・移す提案、保護された設定や実装の変更が要るもの、既存の decision と食い違うもの。
- 言い直しや長い段落の指摘は、同じ決まりが食い違う・読み手が操作を誤るおそれがあるものだけを直す。直すときに条件や既定値を落とさない。
- 確定済み（`status: ready`）の文書は、意味を変えない直しだけにする。文書の `status`・実装・テスト・保護された設定・`CHANGELOG.md` は変えない。
- `docs/en` に対応する文書があるものは同じ内容に直し、`index stale-translations` で古い翻訳が 0 件になる。
- 対応結果の「CHANGELOG に書く事項」の小節に、利用者に見える変更の区分と文案を書く。
- 変えた範囲の整形・lint が通る。全件のテストは親の検証で、`docs:build` と採点は統合の後にオーケストレーターが確かめる。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | open | -    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | -    |
| 3   | 検証し、対応結果にまとめる                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- 元の採点の項目: [[prj-0001:pjr-tza8-regrade-changed-deliverables]]
