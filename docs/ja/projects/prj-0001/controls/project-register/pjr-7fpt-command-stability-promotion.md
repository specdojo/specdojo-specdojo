---
specdojo:
  id: prj-0001:pjr-7fpt-command-stability-promotion
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: question
  item_status: open
  priority: medium
  registered_at: "2026-12-20T01:52:18Z"
  derived_from:
    - PJR-YD67
---

# PJR-7FPT stable に上げるコマンドを決める

## 1. 確認事項

experimental のコマンドのうち、stable に上げる候補（config・exec の status・validate・plan、doctor、where、index、schedule、grade など）を、条件（機械で確かめる手段と移行の道）に照らして何が足りないかを並べ、上げるかを決める。

## 2. 入力

- indie との会話（2026-12-20）: コマンドの区分は stable 7・experimental 27。stable の条件（形を機械で確かめる手段と移行の道）のうち、CLI は今 --help の印と区分の表のテストだけで、stable のコマンドもオプションや出力を固定するテストが無い。オプションのスナップショットのテストと、約束の範囲（人向けの表示は約束しない）を書くことを土台にし、上げる候補は question で決める。
- PJR-XRD5（experimental の変更をどの版で出すか）と関わる。区分を変えると互換を約束する範囲が広がるため、PO の判断が要る。

## 3. 背景

_TODO_: この確認が必要になった背景、前提、制約を記載する。

## 4. 回答候補

| 候補 | 内容   | 利点   | 懸念   |
| ---- | ------ | ------ | ------ |
| A    | _TODO_ | _TODO_ | _TODO_ |

## 5. 回答・結論

_TODO_: 回答または採択した方針を記載する。未回答の場合は `-` とする。

## 6. 承認

| 項目     | 内容   |
| -------- | ------ |
| 回答者   | _TODO_ |
| 回答日   | _TODO_ |
| 承認方式 | _TODO_ |
| 証跡     | _TODO_ |

- 承認方式は既定で `commit`（`register close` により `decided` へ遷移）を用いる。
- 回答が不可逆・高リスク・framework schema 破壊的変更を伴う場合は `PR` 方式で承認し、証跡に PR URL と merge SHA を記載する。

## 7. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
