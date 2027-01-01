---
specdojo:
  id: prj-0001:pjr-q29s-notice-missing-exec-settings
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: change-request
  item_status: done
  priority: medium
  registered_at: "2026-12-31T14:21:49Z"
  completed_at: "2027-01-01T16:57:24Z"
  conclusion: todo の起票で実行の設定の不足を知らせ、取り込み前の登録簿を空と誤らないようにした
---

# PJR-Q29S agent の実行の設定が無いことに、todo を起票しても気づけない

## 1. 変更要求

todo を起票しても、agent の名簿と exec-defaults.yaml が無いことを知らされず、任せる段で初めて分かる。起票や起動のときに気づけるようにしたい。

## 2. 入力

- 提案 1: 最初の todo を起票したとき、名簿か exec-defaults.yaml が無ければ、init --exec を 1 行で案内する
- 提案 2: orchestrator brief は、sync が有効な project では、登録簿の専用ブランチの項目も数えて段階を判定する
- 確かめたこと（2026-12-31、0.23.2）: sync が有効な project で 10 件を超える項目を起票しても、register branch-merge の前は brief が段階 2（register is empty）を返した。取り込んだ後は段階 3 になった。段階 2 の間は、missing-exec-settings の注意が後回しになる
- init の質問を 3 つに絞った決定（PJR-EVNR）は変えずに、気づく機会を足す提案である
- 仕分け（2026-12-31、specdojo-orchestrator）: 優先度の案は medium（今は medium）。理由: 0.24.0 で扱う案。提案 1 は PJR-CFMZ で新しいリポジトリでは解消する。提案 2 の段階の判定は未対応

## 3. 影響評価

| 観点         | 影響                                                                                                      |
| ------------ | --------------------------------------------------------------------------------------------------------- |
| スコープ     | `register add` の案内と、`orchestrator brief` の段階の判定。質問を 3 つに絞った決定（PJR-EVNR）は変えない |
| スケジュール | 0.24.0 に入れる                                                                                           |
| コスト       | 小さい。案内の 1 行と、項目を数える場所の変更                                                             |
| 品質         | 同期を有効にした project で、起票済みなのに「登録簿が空」と言われなくなる                                 |
| 運用         | 設定が足りないことに、任せる前に気づける                                                                  |

## 4. 審査・決定

| 項目     | 内容                                              |
| -------- | ------------------------------------------------- |
| 審査結果 | 承認                                              |
| 決定者   | indie                                             |
| 決定日   | 2027-01-01                                        |
| 実施条件 | 0.24.0 の実装の順番に含めて進める（会話での承認） |

## 5. 実施追跡

| 項目     | 内容                     |
| -------- | ------------------------ |
| 実施担当 | DEV                      |
| 実施期限 | 0.24.0 の公開まで        |
| 完了条件 | 次の一覧のすべてを満たす |
| 対応結果 | 下の「対応結果」のとおり |

完了条件:

- `register add` で `todo` を起票したとき、agent の名簿か `exec-defaults.yaml` が無ければ、足りないものと用意するコマンドを 1 行で案内する。そろっているときと、ほかの type の起票では出さない。起票の成否と `--commit` の動きは変えない。機械向けの出力があるときは、その形を壊さない。
- `orchestrator brief` は、`sync` が有効な project では、手元に取り込んでいない登録簿の専用ブランチの項目も数えて段階を判定する。同期ブランチが無い・読めないときは、今までどおり手元の項目で判定し、失敗で止まらない。
- `sync` が無効な project の判定は変わらない。
- 変えた動きのテストがあり、関係する文書（日本語と、英語版のあるもの）を直してある。全体のテストは親の検証で確かめる。
- 利用者への影響を `CHANGELOG.md` の `[Unreleased]` に書いてある。

対応結果:

- `register add`（`cli:src/register/create-commands.ts`）: `todo` の起票が済んだ後、agent の名簿か実行の設定が無ければ、足りないファイルと `init --exec` のコマンドを標準エラー出力に 1 行で案内する。標準出力・終了コード・`--commit` の動きは変えていない。`--batch` は何件でも 1 行。ほかの type・`--dry-run`・起票の失敗では出さない。
- `orchestrator brief`（`cli:src/orchestrator/brief.ts`）: 手元に項目が 1 件も無く `sync` が有効なときだけ、登録簿の専用ブランチ（ローカルとリモート追跡）の項目を通信せずに数える。無い・読めない ref は飛ばす。手元に項目がある project と、`sync` が無効な project の判定は変わらない。
- 足りないファイルの判定と案内のコマンドは `cli:src/shared/exec-settings-files.ts` にまとめ、両方のコマンドで使う。このため `brief` も、`exec_defaults` の古い名前 `agent_config` で指定したファイルを見るようになった。
- テスト: `cli:tests/src/register/missing-exec-settings.test.ts` を足し、`brief.integration.test.ts` に取り込む前の項目の場合を足した。`inbox.test.ts` と、親の統合テストで落ちた `sync-branches.integration.test.ts` の 1 件は、案内が出ないよう準備に足りない設定を足した。標準エラー出力の比べ方は変えていない。ほかに標準エラー出力の全体を比べるテストは、`todo` を起票しないか、起票を別の処理に置き換えているため、影響しない。executor では実行していない（親の検証で確かめる）。
- 文書: コマンドリファレンスの register と orchestrator（日本語・英語）と `CHANGELOG.md` の `[Unreleased]` を直した。

申し送り:

- _ASSUMPTION_: 別のリポジトリからの起票（`--origin-repository` があるとき）では案内しない。起票した人が直す設定ではなく、示したコマンドを起票元で流す誤りを招くため。
- `brief` の注意 `open-handoff`・`inbox`・`review`・`waiting` は、今までどおり取り込んだ項目だけを数える。完了条件が段階の判定に限られるため。
- 未反映（保護された設定）: `cli:.agents/skills/specdojo-onboarding/SKILL.md` の「最初の項目を起票する」に「取り込む前の `brief` は段階 2 のままなので、同じ項目を重ねて起票しない。」とあり、実装と合わなくなる。「取り込む前でも `brief` は段階 3 になるが、注意は取り込んだ項目だけを数えるため、先に取り込む。」へ直す案。正本を直すと、写しの `cli:templates/agent-skills/` は commit の hook が作り直す。

### 5.9. 確かめと取り込み（specdojo-orchestrator、2027-01-02）

- 守りの処理を 6 か所（todo だけ・別リポジトリからの起票・dry-run・不足なし・同期が無効・リモート追跡）で 1 つずつ外すと、対応するテストが落ちた。
- 統合ブランチに `develop` を取り込んで全テスト 12,634 件・型・lint の合格を確かめ、cli の `develop`（`024fad9d`）へ取り込んだ（GitHub へは未送信）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-evnr-onboarding-stages-decision|PJR-EVNR]]: `init` の質問を 3 つに絞り、`brief` の段階を決めた決定。
- [[prj-0001:pjr-cfmz-init-exec-all-providers|PJR-CFMZ]]: 新しいリポジトリで agent の実行の設定を作る対応。
- [[specdojo:command-reference-register|コマンドリファレンス（register）]]・[[specdojo:command-reference-orchestrator|コマンドリファレンス（orchestrator）]]: 変えた動きの説明。
