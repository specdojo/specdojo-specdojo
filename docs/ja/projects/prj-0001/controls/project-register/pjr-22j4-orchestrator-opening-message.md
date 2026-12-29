---
specdojo:
  id: prj-0001:pjr-22j4-orchestrator-opening-message
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-29T07:07:01Z"
  due_on: "2026-12-30"
---

# PJR-22J4 オーケストレーターの起動時に、状況に応じた一言を出す

## 1. 概要

orchestrator launch と attach は agent を立ち上げるだけで、利用者が最初に話すまで何も出ない。起動と同時に最初の指示を渡し、agent が状況を読んで、短い挨拶と次の一手を話すようにする。

## 2. 入力

- indie の指摘と承認（2026-12-29）。「プロジェクトの状況に応じて、一言何かメッセージを出すようにしたほうが親切では？」
- 起動は `cli:src/orchestrator/launch.ts` と `cli:src/orchestrator/attach.ts`、状況の要約は `orchestrator brief`、agent への指示の正本は `cli:.agents/specdojo-orchestrator.agent.md` にある。
- 手元の版のヘルプで見えた最初の指示の渡し方は、claude と codex が位置引数、agy が `-i`、copilot が `-i`（`--interactive`）、opencode が `--prompt` である。各 CLI で実際に動くことは確かめていない。
- claude の `--disallowedTools` のように複数の値を取る引数に、最初の指示が取り込まれないようにする。Windows の `.cmd` の起動でも壊れない短い 1 行にする。
- `--prompt-file` を使う codex と antigravity では、本文が最初の指示になっている。2 つに分けず、本文の後に挨拶の指示を足す。
- 最初の指示は利用者の発言ではない。承認や指示として扱わず、読み取りだけを行うことを、指示の文と agent への指示の両方に書く。

## 3. 完了条件

- 既定で、`orchestrator launch` と `attach` が最初の指示を渡す。利用者が最初の指示を渡したとき、前の会話を続ける引数（`--continue`・`--resume`・codex の `resume` など）があるとき、`--no-greeting` のときは渡さない
- 5 つの provider ごとに、引数の組み立てのテストがある。複数の値を取る引数と一緒でも、最初の指示が正しい位置にある
- agent への指示に、2〜3 文と次の一手 1 つまで・読み取りだけ・状態ごとの話し始め（導入の直後、引き継ぎ、受信箱、確認待ち、何も無い）が書いてある。言語は `output_locale` に従う
- attach の再起動（specdojo の更新の後の `--continue`）では、挨拶を繰り返さない
- コマンドリファレンスとオーケストレーターのガイドが日英とも直っている
- 実際の画面での確かめは、オーケストレーターが行う。検査とテストは親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                                                                                                               | 担当 | 状態 | メモ |
| --- | ------------------------------------------------------------------------------------------------------------------ | ---- | ---- | ---- |
| 1   | `cli:src/orchestrator/` で最初の指示を渡し、`cli:tests/src/orchestrator/` にテストを足す                           | DEV  | open | -    |
| 2   | `cli:docs/ja/specdojo/references/command-reference-orchestrator.md` など、コマンドリファレンスとガイドを日英で直す | DEV  | open | -    |
| 3   | agent への指示の文案を対応結果に書く。保護された設定で書けないときは、反映をオーケストレーターが行う               | DEV  | open | -    |
| 4   | 実際の画面で、出る場合と出ない場合を確かめる                                                                       | PM   | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
