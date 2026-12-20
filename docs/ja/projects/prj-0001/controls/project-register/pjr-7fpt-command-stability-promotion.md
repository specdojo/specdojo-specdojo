---
specdojo:
  id: prj-0001:pjr-7fpt-command-stability-promotion
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: question
  item_status: decided
  priority: medium
  registered_at: "2026-12-20T01:52:18Z"
  completed_at: "2026-12-20T04:29:14Z"
  conclusion: "案 B: stable は経路・オプション・位置引数・終了コードを約束し、config・exec status/validate/plan・where・doctor を上げる"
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

stable の条件は「形を機械で確かめる手段」と「移行の道」の両方が今の実装にあること。区分は stable 7・experimental 27 で、手引きで最初に使う `config init` も experimental だった。PJR-YD67 でオプションのスナップショットのテストが入り、全コマンドのオプションの増減・変化を検出できるようになった。一方、コマンドの出力（表示・`--json`）を固定するテストは無い。

## 4. 回答候補

| 候補 | 内容                                                                                                                              | 利点                                                                   | 懸念                                                           |
| ---- | --------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- | -------------------------------------------------------------- |
| A    | 今は上げない。PJR-B4PG で約束の範囲を書いてから改めて選ぶ                                                                         | 約束を先に固めるので後から食い違わない                                 | stable が少ないまま続く                                        |
| B    | 約束の範囲をオプションと終了コードに絞り、形が落ち着いたコマンド（config、exec の status・validate・plan、where、doctor）を上げる | 手引きで最初に触るコマンドが stable になる。今あるテストで確かめられる | 出力の形は約束しないと明記する必要がある                       |
| C    | 候補を広く上げる（schedule・grade・index も）                                                                                     | 利用者から見て分かりやすい                                             | grade・schedule は形が動いており、移行の道を付ける手間が大きい |

## 5. 回答・結論

B を採る。

- stable のコマンドが約束する範囲は、コマンドの経路・オプション・位置引数・終了コードとする。人が読む表示の文面と並び、`--json` の出力は約束しない（experimental の扱い）。ファイルへの出力は、「約束ごとの一覧」のそれぞれの行の区分に従う。
- 上げるコマンド: `config`（`init`・`show`・`set-user`・`scaffold`）、`exec status`、`exec validate`、`exec plan`、`where`、`doctor`。
- schedule・grade・index など、ほかのコマンドは experimental のまま残す。
- 約束の範囲の記述と区分の表の変更は PJR-B4PG で行う。出す版は PJR-XRD5 の判断に従う。

## 6. 承認

| 項目     | 内容                                            |
| -------- | ----------------------------------------------- |
| 回答者   | indie                                           |
| 回答日   | 2026-12-20                                      |
| 承認方式 | commit                                          |
| 証跡     | オーケストレーターとの会話で推奨の B を承認した |

- 承認方式は既定で `commit`（`register close` により `decided` へ遷移）を用いる。
- 回答が不可逆・高リスク・framework schema 破壊的変更を伴う場合は `PR` 方式で承認し、証跡に PR URL と merge SHA を記載する。

## 7. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
