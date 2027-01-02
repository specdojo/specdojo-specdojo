---
specdojo:
  id: prj-0001:pjr-zgr2-security-exception-and-guide
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2027-01-02T02:28:25Z"
  block_reason: "parent validation failed: cli:test-docs"
  derived_from:
    - PJR-R1YT
---

# PJR-ZGR2 安全性の期限付きの例外と、無人で動かすときの推奨の環境を文書に入れる

## 1. 概要

nfr-sec-ex-001 を 2027-03-31 までの例外とする決定を要件と受入条件に書き、exec 設定ガイドに隔離した環境の案内を足す

## 2. 入力

- 決定: PJR-R1YT の「回答・結論」の SAC-SEC-04
- ガイドに足す文の案: PJR-MTKX の対応結果の「ガイドに足す文の案」。実機の試しは済んでいない
- 見本のファイル（templates/devcontainer/unattended/）は、試しが済むまで置かない。案内の文から見本への参照を外す

## 3. 完了条件

- `nfr-security-safety` の `nfr-sec-ex-001` に、失効日 2027-03-31・承認者（PO）・承認の記録（PJR-R1YT）・代わりの守り（無人の実行は推奨の環境で行う）が書いてある。期限までに隔離しての検証の形を決めることと、期限を過ぎたら例外として扱わないことが書いてある。
- `sac-security-safety` の 2 つの未決（失効日、承認された期限内の例外で必須の条件を満たしたとみなすか）が、決定どおりに閉じてある。`SAC-SEC-04` そのものを合格とは書いていない。
- 初期公開の条件・テスト方針など、関わる文書に食い違いが無い。読んで変えなかった文書も対応結果に書いてある。
- `exec-config-guide`（日本語・英語）に「無人で動かすときの推奨の環境」があり、この形を実機で通して試していないことが書いてある。無い見本やファイルを案内していない。英語版の `source_hash` がそろっている。
- 未修正の弱点の再現の手順は書いていない。型と文書の `status` は変えていない。検査は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                 | 担当 | 状態 | メモ |
| --- | -------------------- | ---- | ---- | ---- |
| 1   | 要件と受入条件を直す | DEV  | open | -    |
| 2   | ガイドに案内を足す   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
