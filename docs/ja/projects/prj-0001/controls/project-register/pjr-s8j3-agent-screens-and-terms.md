---
specdojo:
  id: prj-0001:pjr-s8j3-agent-screens-and-terms
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: medium
  owner: PM
  registered_at: "2027-01-02T02:31:02Z"
  derived_from:
    - PJR-7T8H
---

# PJR-S8J3 CLI ごとの画面の見分けと、1 行の知らせを入れてよい条件を確かめる

## 1. 概要

Copilot と Antigravity の画面を録って待ち受け・処理中・承認の確認を見分けられるかを調べ、codex の新しい版で今の型が当たるかと、利用条件を確かめる

## 2. 入力

- 今の型: cli:src/orchestrator/attach-idle.ts と tests/fixtures/orchestrator-attach/
- 入っている版（2027-01-02）: Copilot CLI 1.0.129、agy 1.6.7、codex 0.180.0
- agy は 2027-01-04 02:26 UTC まで利用上限で使えない
- 実機の CLI を動かすため、オーケストレーターが行う

## 3. 完了条件

- Copilot CLI と Antigravity CLI の、待ち受け・処理中・承認の確認の画面の録りと、確実に見分けられるかの判断が対応結果にある。録れなかった画面は、そう書いてある。
- codex 0.180.0 の待ち受けと処理中の画面に、今の型が当たるかを確かめてある。
- Antigravity・Copilot の利用条件の下で、公式 CLI を端末で包んで 1 行を入れる使い方が認められるかを、公式の文書の箇所と調べた日を添えて書いてある。はっきりしない点は、そう書いてある。
- 録りに、認証情報・個人の情報・公開しない内容が入っていない。

## 4. 作業内容

| No  | 作業                          | 担当 | 状態 | メモ           |
| --- | ----------------------------- | ---- | ---- | -------------- |
| 1   | Copilot と codex の画面を録る | PM   | open | -              |
| 2   | 利用条件を調べる              | PM   | open | -              |
| 3   | Antigravity の画面を録る      | PM   | open | 上限の解除の後 |

## 5. 対応結果

2027-01-02 の時点の途中の結果（specdojo-orchestrator）。一時のフォルダで実機の CLI を `node-pty`（120 桁・40 行）で起動し、画面を録った。録りは手元の `tmp/orchestrator/attach-screens-0102/` にあり、実装のときに `tests/fixtures/orchestrator-attach/` へ入れる。認証情報・個人の情報が無いことを見た。

### 画面の見分け

| CLI             | 画面                                               | 見分け                                                                                                                         |
| --------------- | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| codex 0.180.0   | 待ち受け、入力中、処理中、応答の後、コマンドの承認 | 今の型のままで、待ち受け・処理中・承認を正しく見分けた。入力中は待ち受けにならない。承認の型は仮だったが、実機の画面に当たった |
| copilot 1.0.129 | フォルダの信頼の確認                               | `enter to select · esc to cancel` と番号つきの選択肢                                                                           |
| copilot 1.0.129 | 待ち受け、応答の後                                 | 罫線に挟まれた空の `❯` と、最下行の `/ commands · ? help`                                                                      |
| copilot 1.0.129 | 入力中                                             | 最下行が `@ files/sessions · # issues` に替わり、`? help` が消える                                                             |
| copilot 1.0.129 | 処理中                                             | 最下行の `Working` と `ctrl+c interrupt`                                                                                       |
| copilot 1.0.129 | 利用者への質問                                     | `Copilot needs information.` と `enter accept · ctrl+d decline`。入力欄が無い                                                  |
| copilot 1.0.129 | コマンドの承認                                     | `Do you want to run this command?` と番号つきの選択肢。入力欄が無い                                                            |
| agy 1.6.7       | 未確認                                             | 2027-01-04 11:26 JST の上限の解除の後に録る                                                                                    |

copilot は、録った画面の範囲では確実に見分けられる。長い会話、agent を指定した起動、裏で動く agent がある場合は録っていない。

### 画面を使わない、公式の入口

- codex: `codex queue --thread <会話の ID か名前> --message <文>` が、ある会話に文を積む。`--resume` で会話の再開も試す（0.180.0 の `--help` で確かめた。動かしてはいない）。
- copilot: hook の `notification` が返す `additionalContext` は、会話が待ち受けのときに処理を始めることがあると文書にある <https://docs.github.com/en/copilot/reference/hooks-configuration>。外から好きなときに起こせるかは確かめていない。`--acp` もある。
- agy: `agy acp`（ACP のサーバー）、`agy server`、`agy remote-control` がある。外から文を渡せるかは確かめていない。

### 利用条件（2027-01-02 に参照）

- Antigravity <https://antigravity.google/docs/faq>: 改変していない本体を、用意された入口（supported interfaces）から動かすことを認め、例に ACP での第三者の UI、別の harness からの呼び出し、`agy -p` を挙げる。資格情報の外での利用、本体の改変・迂回、外部の agent の生のモデル代わりの利用を禁じる。端末で包んで 1 行を入れる使い方は、認めるとも禁じるとも書いていない。設計では、agy は区切りで受信箱を読む方式を既定とし、画面へ入れる方式は既定で切るのが安全である。
- Copilot: スクリプトや自動化からの利用は公式の文書にある <https://docs.github.com/en/copilot/how-tos/copilot-cli/automate-copilot-cli/run-cli-programmatically>。追加の製品の条件のページには、端末で包む使い方の定めは見つからなかった。個人の利用者に当たる GitHub の利用規約の本文（AI の節）は読んでいない。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
