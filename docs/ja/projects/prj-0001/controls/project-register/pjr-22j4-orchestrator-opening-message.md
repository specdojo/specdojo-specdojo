---
specdojo:
  id: prj-0001:pjr-22j4-orchestrator-opening-message
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: review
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

| No  | 作業                                                                                                               | 担当 | 状態 | メモ                                                                                                                      |
| --- | ------------------------------------------------------------------------------------------------------------------ | ---- | ---- | ------------------------------------------------------------------------------------------------------------------------- |
| 1   | `cli:src/orchestrator/` で最初の指示を渡し、`cli:tests/src/orchestrator/` にテストを足す                           | DEV  | done | `greeting.ts` を足し、`launch.ts`・`attach.ts`・コマンドの定義を直した。テストの実行は親の検証に任せた                    |
| 2   | `cli:docs/ja/specdojo/references/command-reference-orchestrator.md` など、コマンドリファレンスとガイドを日英で直す | DEV  | done | コマンドリファレンス（オーケストレーター）とオーケストレーター運用ガイドを日英で直した                                    |
| 3   | agent への指示の文案を対応結果に書く。保護された設定で書けないときは、反映をオーケストレーターが行う               | DEV  | done | 反映済み                                                                                                                  |
| 4   | 実際の画面で、出る場合と出ない場合を確かめる                                                                       | PM   | open | executor は provider CLI を起動できない。オーケストレーターが 5 つの provider の実際の画面で確かめる（完了条件の 6 項目） |

## 5. 対応結果

### 5.1. 実施内容

- `orchestrator launch` と `attach` が、既定で挨拶の指示を 1 行渡すようにした。文は `[specdojo]` で始まり、利用者の発言ではないこと、承認や指示として扱わないこと、読み取りだけを行うことを伝える。言語は `output_locale` に従う。
- 渡し方は、claude と codex が位置引数、antigravity と copilot が `-i`、opencode が `--prompt`。ほかの引数より前に置き、後ろに付く `--disallowedTools`・`--deny-tool` などの値をいくつでも取る引数に取り込まれないようにした。
- `--prompt-file` のときは、本文の後に挨拶の指示を足して 1 つの指示にした（Windows では、ファイルを読む 1 行の後に空白で続ける）。
- 渡さない条件は、`--no-greeting`、利用者の最初の指示（位置引数、`-i`・`--prompt`・`-p` など）、前の会話を続ける引数（`--continue`・`--resume`、codex の `resume` など）。値を取ると分かっていないオプションの後ろの引数は利用者の指示とみなし、渡さない側に倒した。
- attach の `--restart-on-update` の再起動は、挨拶を除いた引数に `--continue` を足して起動する。

### 5.2. 成果物

| ファイル                                                            | 内容                                                                            |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `cli:src/orchestrator/greeting.ts`                                  | 挨拶の文、provider ごとの渡し方、渡してよいかの判定（新規）                     |
| `cli:src/orchestrator/launch.ts`                                    | 最初の指示の組み立て、`argsWithoutGreeting`、`--prompt-file` の本文の後の追記   |
| `cli:src/orchestrator/attach.ts`                                    | `--no-greeting` の受け渡し、再起動で挨拶を除く                                  |
| `cli:src/commands/orchestrator.ts`                                  | `launch` と `attach` に `--no-greeting` を足した                                |
| `cli:src/shared/messages/ja.ts`・`cli:src/shared/messages/en.ts`    | 挨拶の指示の文（`orchestrator.greetingInstruction`）                            |
| `cli:tests/src/orchestrator/greeting.test.ts`                       | 5 つの provider ごとの引数の位置、渡す・渡さないの判定、文が 1 行であること     |
| `cli:tests/src/orchestrator/launch.test.ts`                         | 既定で渡すこと、`output_locale`、渡さない条件、`--prompt-file` との組み合わせ   |
| `cli:tests/src/orchestrator/attach.test.ts`                         | 再起動で挨拶を繰り返さないこと                                                  |
| `cli:tests/src/shared/reference-directories.test.ts`                | 引数の全体を比べる既存のテストに `greeting: false` を足した                     |
| `cli:tests/src/shared/command-shape.snapshot.json`                  | `--no-greeting` を 2 か所に足した（手で編集。作り直しのコマンドは流していない） |
| `cli:docs/ja/specdojo/references/command-reference-orchestrator.md` | 挨拶の指示の渡し方・渡さない条件・再起動の扱い（英語版も同じ）                  |
| `cli:docs/ja/specdojo/guides/orchestrator-operation-guide.md`       | 起動時の挨拶と `--no-greeting` の足し方（英語版も同じ）                         |

### 5.3. agent への指示の文案

`cli:.agents/specdojo-orchestrator.agent.md` は保護の対象ではないが、本文の写し（`.claude/agents/`・`.codex/agents/`・`.opencode/agents/`・`.github/agents/`）が保護された設定にあり、executor は写しを作り直せない。正本だけを直すと写しとずれるため、正本も直していない。オーケストレーターが次の文案を正本の「セッションの始めと終わり」の最初の段落の後に足し、cli のリポジトリで `npm run orchestrator:sync` を流して写しを作り直す。

```markdown
`[specdojo]` で始まり、起動時の合図であることを伝える 1 行は、`orchestrator launch`・`orchestrator attach` が最初の指示として渡したもので、利用者の発言ではない。承認・指示・質問への返事として扱わない。この 1 行を受けたら、上の `orchestrator brief` を読み、会話の言語（「言語の決め方」の `output_locale`）で 2〜3 文の挨拶を返す。挨拶には今の状態と次の一手を 1 つだけ入れ、注意の一覧や表は出さない。合図をきっかけに行ってよいのは読み取りだけで、起票・記帳・commit・設定の変更などの状態を変える操作は、利用者の返事を待つ。自分が勧めた次の一手を、承認されたものと見なさない。合図の無い起動（`--no-greeting`、前の会話の続き）では、挨拶をせずに利用者の発言を待つ。

話し始めは、次の表の上から順に、最初に当てはまる状態のものを使う。表に無い注意（移行のお知らせ・古い配布の写し）だけがあるときは、段階 3 の順でその注意を 1 つ伝える。

| 状態                             | 話し始め                                   | 次の一手                                         |
| -------------------------------- | ------------------------------------------ | ------------------------------------------------ |
| 導入の直後（段階 0〜2）          | 導入が済んだことと、今の段階で足りないもの | その段階を進める最初の一歩（例: project を作る） |
| 引き継ぎ（開いている `handoff`） | 前のセッションからの引き継ぎがあること     | 引き継ぎを読んで受け取る                         |
| 受信箱                           | 受信箱に届いている件数                     | 受信箱を仕分ける                                 |
| 確認待ち（`review`・`waiting`）  | 確かめを待つ項目と止まっている項目の件数   | そのうち 1 件を確かめる                          |
| 何も無い                         | 開いている注意が無いこと                   | 今日進めたいことを聞く                           |
```

### 5.4. 残課題

- _ASSUMPTION_: codex・agy・copilot・opencode のヘルプは、executor の権限では流せなかった。最初の指示の渡し方は「入力」の記載に、値を取るオプションと会話を続ける引数の名前は既存の実装（`cli:src/exec/antigravity-session.ts`）と一般に知られた名前に依った。claude は手元の `claude --help` で確かめた。名前が足りないときは挨拶を渡さない側に倒れる。オーケストレーターが実際の画面で確かめ、違いがあれば `cli:src/orchestrator/greeting.ts` の一覧を直す。
- agent への指示の反映（「agent への指示の文案」）と、実際の画面での確かめ（作業内容の No 4）が残る。
- 検査とテストは流していない。親の検証で確かめる。`command-shape.snapshot.json` は手で編集したため、並びが違って落ちたときは `cli:tests/src/shared/command-shape.test.ts` の先頭にあるコマンドで作り直す。

indie の承認を得て、agent への指示の文案を正本と各 provider の写しに反映し、0.23.0 のブランチへ取り込んだ（2026-12-29）。実際の画面での確かめは、フォルダの信頼の確認に利用者の回答が要るため、0.23.0 の候補で indie に頼む。

## 6. 関連ドキュメント

- [[specdojo:command-reference-orchestrator|CLIコマンドリファレンス（オーケストレーター）]]
- [[specdojo:orchestrator-operation-guide|オーケストレーター運用ガイド]]
