---
specdojo:
  id: prj-0001:pjr-dyyz-reporter-settings-push-deny
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: question
  item_status: decided
  priority: medium
  registered_at: "2026-12-19T23:43:24Z"
  completed_at: "2026-12-20T06:53:05Z"
  conclusion: "案 A: reporter の共有の設定に 0.19.0 の原本の git push・gh の禁止を取り込む"
---

# PJR-DYYZ reporter の claude の設定に、0.19.0 の原本にある git push と gh の禁止を取り込むか

## 1. 確認事項

共有の .specdojo/claude/settings.report.json は guarded-push だけを禁じ、0.19.0 の原本が reporter に禁じる git push・gh（/usr/bin・/usr/local/bin の絶対パスを含む）を禁じていない。取り込むかを決める。

## 2. 入力

- 見つけた経緯（prj-0002、2026-12-20）: prj-0002 の配ったファイルを 0.19.0 に揃える際、prj-0001 と共有する手直しの 8 件（claude の settings.edit・report・review、opencode の executor・reporter・review-executor、opencode.json、lefthook.yml）は今のまま残した。そのうち settings.report.json だけ、原本と比べて禁止が少ない。
- 差分: 0.19.0 の原本の deny にある Bash(git push)・Bash(git push `*)`・Bash(gh `*)`・Bash(/usr/bin/git push)・Bash(/usr/bin/git push `*)`・Bash(/usr/bin/gh `*)`・Bash(/usr/local/bin/git push)・Bash(/usr/local/bin/git push `*)`・Bash(/usr/local/bin/gh `*)` が共有の版に無い。共有の版にあり原本に無いのは Bash(npx specdojo `guarded-push*)` の deny と空の allow。
- prj-0002 の側では直さない。共有の設定のため、取り込むなら prj-0001 の develop で変え、prj-0002 はそれに合わせる。担当と期限は prj-0001 の側で決める。
- 仕分け（2026-12-20、specdojo-orchestrator）: 優先度の案は medium（今は medium）。理由: prj-0002 からの共有の reporter の設定の問い。question のまま indie の判断を待つ。取り込むと決まれば、prj-0001 の feature ブランチで .specdojo/claude/settings.report.json に 0.19.0 の原本の deny を足す（保護された設定のため承認のもとで）。

## 3. 背景

_TODO_: この確認が必要になった背景、前提、制約を記載する。

## 4. 回答候補

| 候補 | 内容                                                                              | 利点                                                            | 懸念                                              |
| ---- | --------------------------------------------------------------------------------- | --------------------------------------------------------------- | ------------------------------------------------- |
| A    | 0.19.0 の原本の `git push`・`gh`（絶対パスを含む）の禁止を足し、重複の 1 行を消す | reporter の push・GitHub 操作の道を塞ぐ。原本とそろい差が出ない | 保護された設定のため feature ブランチと承認が要る |
| B    | 今のまま                                                                          | 手間が無い                                                      | reporter の設定として穴が残り、原本との差も残る   |

## 5. 回答・結論

A を採る。共有の `.specdojo/claude/settings.report.json` の deny に、0.19.0 の原本にある `git push`（`/usr/bin`・`/usr/local/bin` の絶対パスを含む）と `gh` の禁止を足し、重複していた `npx specdojo guarded-push*` の 1 行を消して、原本と同じ内容にする。reporter は result を書くだけで、push と PR は runner とオーケストレーターの `guarded-push` が行うため、reporter が `git push`・`gh` を使う場面は無い。

- 変更は prj-0001 の `feature/prj-0001/report-settings-deny` で行い、`project/prj-0001/develop` へ取り込む（保護された設定のため indie の承認のもと）。
- prj-0002 は、この取り込みに合わせる。prj-0002 の作業は prj-0002 のオーケストレーターが行う。

## 6. 承認

| 項目     | 内容                                            |
| -------- | ----------------------------------------------- |
| 回答者   | indie                                           |
| 回答日   | 2026-12-20                                      |
| 承認方式 | commit                                          |
| 証跡     | オーケストレーターとの会話で推奨の A を承認した |

- 承認方式は既定で `commit`（`register close` により `decided` へ遷移）を用いる。
- 回答が不可逆・高リスク・framework schema 破壊的変更を伴う場合は `PR` 方式で承認し、証跡に PR URL と merge SHA を記載する。

## 7. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
