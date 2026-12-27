---
specdojo:
  id: prj-0001:pjr-g1z3-quick-start-and-setup-guide-corrections
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-27T20:39:21Z"
  due_on: null
  completed_at: "2026-12-27T20:50:56Z"
  conclusion: 採点で見つかった、クイックスタートのコマンドの順番と commit の時点、環境の準備ガイドの導入の対象と読む順番などの誤りを直した
  commit_type: fix
  commit_scope: docs
---

# PJR-G1Z3 クイックスタートと環境の準備ガイドの、手順の誤りと抜けを直す

## 1. 概要

採点で、コマンドの順番・commit の時点・矛盾する説明などの指摘が出た。

## 2. 入力

- 由来: 採点 `gd-night-1228`（2026-12-28）の指摘。どちらの文書も合格だが、手順の誤りと抜けがある
- 指摘の全文: project の `docs/ja/projects/prj-0001/execution/grade/results/cli/` の `specdojo.quick-start-guide.yaml` と `specdojo.environment-setup-guide.yaml`
- 入れる版: 0.23.0

## 3. 完了条件

- クイックスタートの次の指摘を、実際のコマンドの動きを確かめて直す。指摘が誤りなら、直さない理由を対応結果に書く。
  - agent が作った strategy を `--force` の生成で上書きしうるコードブロックの並び。
  - 起票・close・個票の記入を commit する時点が無い。
  - `schedule build` の案内が、ほかのガイドの案内と違う。
  - `project list` で repos を確かめるという説明と、表示されないという説明の矛盾。
  - 毎日の確認の依頼に、平日だけの cron の例を示している。
  - 実行が失敗・待機で止まったときの参照先が無い。
- 環境の準備ガイドの次の指摘を直す。
  - CLI の表に Copilot と Antigravity が無い。Dev Container で自動で入る CLI の説明が、copilot を選んだ場合に合わない。
  - 読む章の順番と、Dev Container の章へ戻る案内。
  - Windows で WSL が要るかの説明の食い違いと、「ID の短縮」の説明の不足。
- 上に無い指摘（章の移動や言い直しなど）は直さない。本文を増やしすぎず、同じ説明は参照にする。
- 日本語版と英語版をそろえ、英語版の翻訳元のハッシュを更新する。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ                                                              |
| --- | -------------------------------------- | ---- | ---- | ----------------------------------------------------------------- |
| 1   | 由来の項目の対応結果を読み、再現を試す | DEV  | done | 採点の指摘を、CLI の実装・ヘルプ・`project list` の出力と照合した |
| 2   | 直してテストを足す                     | DEV  | done | 文書だけの変更のため、テストは足していない                        |
| 3   | 対応結果にまとめる                     | DEV  | done | -                                                                 |

## 5. 対応結果

完了条件に挙がった指摘はすべて妥当と判断し、日本語版と英語版の両方を直した。誤りとして直さなかった指摘は無い。挙がっていない指摘（章の移動や言い直しなど）は直していない。

### 5.1. クイックスタート

- strategy の生成: `--force` は既存の strategy を書き換える。`exec run` と close の間にあった生成のコマンドを別のコードブロックへ分け、自分で流すのは agent に任せない場合だけと書いた。
- commit の時点: epic と子 todo の起票・close に `--commit` を付けた。個票に書いた完了条件は、`exec run` の前に commit する手順を足した。`--commit` 付きの close は、個票に未 commit の変更があると止まる（`src/register/register.ts` で確認）。
- schedule の生成: 案内を `build --only schedule` にそろえた。`--track` と `--force` を受け付けることをヘルプで確かめた。
- `project list`: 出力は project ID と schedule・execution のパスだけで、repos は出ない。コメントを出力に合わせた。
- cron の例: 毎日の朝 9 時（`0 9 * * *`）に直した。
- 失敗・待機で止まったとき: exec運用ガイドの「中断・訂正・再実行」と「register実行の再開」への参照を足した。

### 5.2. 環境の準備ガイド

- CLI の表に Copilot と Antigravity を足した。導入とログインの方法は、公式の文書で 2026-12-28 に確かめた。実機では導入していない。
- Dev Container で自動で入る CLI を列挙し、Copilot は手で入れること、volume が無く作り直すとやり直しになることを書いた（`src/devcontainer/scaffold.ts` で確認）。
- 読む順番を冒頭と「環境を選ぶ」に書き、共通の章の途中に Dev Container の章へ進んで戻る案内を足した。
- Windows のホストの WSL は推奨とし、必須なのは端末からコンテナの tmux に入るスクリプトを使う場合だけと書いた。Git Bash のホストは、ホストで動く `initializeCommand` が `cmd.exe` に対応することを実装で確かめただけで、実機では通していない。
- 「ID の短縮」を、短い track 名を使うことと、28 文字を超える新しいタスク ID の自動の短縮の説明に置き換えた。

### 5.3. CHANGELOG に書く事項

- 区分: 不具合修正
- 文案: クイックスタートと環境の準備ガイドの、手順の誤りと抜けを直しました。クイックスタートでは、agent が作った strategy を上書きしうるコマンドの並びを分け、起票・close・個票の記入を commit する時点と、実行が止まったときの参照先を足しました。環境の準備ガイドでは、Copilot と Antigravity の CLI の導入、Dev Container を使うときに読む順番、Windows で WSL が要る条件を書きました（PJR-G1Z3）。

### 5.4. 残課題

- 「Schedule を生成する」で作られる `sch-track-launch.yaml` を commit する時点は、今回の指摘に無いため書いていない。要るかは別に判断する。
- ほかのガイド（Schedule設計ガイドなど）には `schedule build` の案内が残る。今回の対象外とした。

## 6. 関連ドキュメント

- [[specdojo:quick-start-guide|Quick Start ガイド]]
- [[specdojo:environment-setup-guide|環境の準備ガイド]]
- [[specdojo:exec-operation-guide|exec運用ガイド]]
