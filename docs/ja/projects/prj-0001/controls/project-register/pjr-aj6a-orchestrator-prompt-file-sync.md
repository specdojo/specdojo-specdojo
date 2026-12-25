---
specdojo:
  id: prj-0001:pjr-aj6a-orchestrator-prompt-file-sync
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-25T15:06:50Z"
  due_on: "2026-12-28"
  completed_at: "2026-12-25T21:56:35Z"
  conclusion: orch:agy と orch:sol が配布の指示書を読むようにし、独自のファイルを消した。indie の承認を得て develop に取り込んだ
  derived_from:
    - prj-0002:PJR-66SZ
---

# PJR-AJ6A orch:agy と orch:sol が読むオーケストレーターの指示書を配布の版にそろえる

## 1. 概要

antigravity と codex の起動（orch:agy・orch:sol）は独自のファイル .agents/specdojo-orchestrator.agent.md を読む。update --files-only の対象外のため 0.20.0 の本文が入らず、ほかの provider と指示がずれる。prj-0001 と prj-0002 の両方をそろえる

## 2. 入力

- 2026-12-26 の確認: .agents/specdojo-orchestrator.agent.md は prj-0001 と prj-0002 で同じ内容。最後の更新は prj-0001 の dfd54c78c（specdojo 0.18.0 に上げたとき）
- 2026-12-26 の確認: 配布の写し .specdojo/codex/orchestrator.md は update --files-only で 0.20.0 に更新される。0.20.0 で orchestrator launch --prompt-file（codex と antigravity）が使える
- 案（未決定）: package.json の orch:agy・orch:sol を --prompt-file で配布の写しを読む形に変え、独自のファイルをなくす。担当と期限は未定
- 仕分け（2026-12-26、specdojo-orchestrator）: 優先度の案は medium（今は medium）。理由: indie が 2026-12-26 に、担当 DEV・期限 12/28 で受け付け、差分の用意まで進めると決めた。prj-0002 側は prj-0002 のオーケストレーターに任せる

## 3. 完了条件

- prj-0001 の `orch:agy`・`orch:sol` が、`orchestrator launch --prompt-file` で配布の写し（`.specdojo/<provider>/orchestrator.md`）を読む。写しは `update --files-only` の対象になっている。
- 独自のファイル `.agents/specdojo-orchestrator.agent.md` を消し、それを指す所（運用メモなど）を直す。過去の記録は書き換えない。
- どちらの script も、指示書が見つからない・引数が渡らないことなく起動することを確かめる（会話はしない）。
- 保護された設定なので、差分を示して indie の承認を得てから develop へ取り込む。prj-0002 側は対象外とする。

## 4. 作業内容

| No  | 作業                                | 担当         | 状態 | メモ                              |
| --- | ----------------------------------- | ------------ | ---- | --------------------------------- |
| 1   | feature ブランチに差分を用意する    | orchestrator | done | -                                 |
| 2   | indie の承認を得て develop に入れる | orchestrator | done | 2026-12-26 に承認を得て取り込んだ |

## 5. 対応結果

- `feature/prj-0001/orch-prompt-file` に差分を用意した。まだ develop へは入れていない。
- `orch:agy`・`orch:sol` は `--prompt-file` で `.specdojo/antigravity/orchestrator.md`・`.specdojo/codex/orchestrator.md` を読む。使うモデルは変えていない。
- `.specdojo/antigravity/` に配布物 7 件（指示書、権限の設定 4 件、設定の見本 2 件）を足した。権限の設定は、いま使われている package の中の物と同じ内容なので、agy の動きは変わらない。
- `.agents/specdojo-orchestrator.agent.md` を消し、運用メモの 1 か所の参照を直した。
- 偽の `agy`・`codex` に渡る引数を見て、指示書の全文・モデル・参照するリポジトリが渡ることを確かめた。本物の agent では起動していない。`doctor` と `lint:md` は通った。
- 案内のうち `orch:agy-neon` の script は、依頼に無いため足していない。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
