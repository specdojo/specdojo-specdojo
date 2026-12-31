---
specdojo:
  id: prj-0001:pjr-f2y6-bench-project
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: PM
  registered_at: "2026-12-30T00:05:04Z"
  completed_at: "2026-12-31T00:15:33Z"
  conclusion: ローカル LLM の評価の一式を、非公開の specdojo-bench と prj-0004 に分けた
  derived_from:
    - PJR-KD66
  depends_on:
    - PJR-KD66
    - PJR-CT5Q
---

# PJR-F2Y6 prj-0004 と specdojo-bench を用意し、Muse の評価の一式を移す

## 1. 概要

ローカル LLM のベンチを、課題・環境・道具・結果をまとめて残せる専用のリポジトリと project に移す

## 2. 入力

- indie の依頼（2026-12-30）。「テスト環境やデータなどもそちらに保存できるので、プロジェクトリポジトリの肥大化を回避できるのではと思います」
- 移す素材は `tmp/orchestrator/muse15/`（道具を除いて 2.3 MB、Git の外）と、使い捨ての `worktrees/muse15-bench`・`worktrees/muse15-bench2`
- 課題に実際の実行記録を使っている。公開すると、モデルが正解を学習するおそれもあるため、最初は非公開にする
- GitHub のリポジトリを作る操作は indie が行う

## 3. 完了条件

- `specdojo-bench` が GitHub に非公開であり、課題と正解、環境の作り方、agent の設定、採点の道具、モデルごとの結果と集計を置く場所が決まっている
- `prj-0004` の登録簿・名簿・設定があり、`orchestrator brief` と `register add --dry-run` が動く
- Muse の評価の一式が入り、書いてある手順のとおりに 1 課題を測り直せる
- 認証情報や個人の情報が入っていない
- 公開の登録簿と実行記録に、課題の正解が書かれていない。`specdojo-bench` を公開するときに、正解を公開する範囲が決めてある
- 過去の gemma・qwen の評価の個票（PJR-HTAP・PJR-VQB5・PJR-WJPX・PJR-0ZAS・PJR-ZSJQ）を、結果の一覧から参照できる
- PJR-WQ29 には結論と参照先だけが残っている

## 4. 作業内容

| No  | 作業                                            | 担当 | 状態 | メモ                                 |
| --- | ----------------------------------------------- | ---- | ---- | ------------------------------------ |
| 1   | GitHub にリポジトリを作る                       | PO   | done | indie が行う                         |
| 2   | フォルダの構成を決め、prj-0004 の設定を用意する | PM   | done | -                                    |
| 3   | Muse の評価の一式を移し、1 課題を測り直す       | DEV  | done | -                                    |
| 4   | 過去の評価の一覧を作り、個票の参照先を直す      | PM   | done | 一覧は作った。個票を直すのは送信の後 |

## 5. 対応結果

2026-12-31 に、手元で用意した。GitHub へはまだ送っていない。

- `prj-0004`: ブランチ `project/prj-0004/develop` を `main` から切り、設定・名簿・役割を作った。`orchestrator brief` と `register add --dry-run` が動く。`specdojo-bench` は、非公開のリポジトリ（`private: true`）として宣言した。
- `specdojo-bench` の `develop`: 課題、環境、道具、Muse の評価の結果（報告 60 回、編集 29 回、採点 24 件と、その確認）、結果の一覧を入れた。一覧から、過去の gemma・qwen の評価の 5 項目を参照できる。
- 報告の課題は、prj-0001 の実行の記録を直接読む作りだった。記録は 7 日で整理されるため、入力を写して固定した。
- 書いた手順のとおりに測り直した。報告 1 件は成功、編集 1 件は 2 つのモデルとも前回と同じ差分、採点 3 件は欠陥 9 つのうち 8 つを見つけた（前回は 2 回とも 9 つ）。
- 前回の採点の課題は、Git の履歴を見れば答えが分かる作りだった。実行の記録を調べ、Muse が履歴を見ようとした 2 回とも権限で断られていたことを確かめた。前回の結論は変わらない。作りは直した。
- 認証情報の形の文字列は見つからなかった。公開するときに外すものは、`specdojo-bench` の README に書いた。

残り:

- GitHub に `specdojo-bench` を非公開で作る（indie）。作った後に送信し、PJR-WQ29 を結論と参照先だけに減らす。
- 使い終わった評価の作業ツリーが約 34 GB ある。送信の後に、消してよいかを indie に聞く。

2026-12-31 の昼に、残りを終えた。上の「残り」のうち、GitHub での作成・送信と PJR-WQ29 の整理は済んだ。

- `specdojo-bench` は GitHub に非公開であり、既定のブランチは `main`、ライセンスは MIT とした（indie の決定）。`main` は indie が、`develop` はオーケストレーターが送った。
- `prj-0004` のブランチも送り、GitHub の検査が通った。
- PJR-WQ29 は決定と参照先だけにした。短くする前の本文には、採点の課題に入れた欠陥の一部の種類が書かれており、公開の Git の履歴には残る。採点の課題を公開の比較に使うときは、欠陥を入れ直すとよい。
- 評価で使い終わった作業ツリー（約 34 GB）を消すかは、別に indie に聞く。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
