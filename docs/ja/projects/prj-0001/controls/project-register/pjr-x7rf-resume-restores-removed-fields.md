---
specdojo:
  id: prj-0001:pjr-x7rf-resume-restores-removed-fields
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-31T11:49:26Z"
  completed_at: "2026-12-31T13:46:05Z"
  conclusion: 止まった実行の再開・統合で、外した欄が個票に戻らないようにした（hotfix/0.23.4）
---

# PJR-X7RF 止まった実行を再開すると、外した欄が個票に戻る

## 1. 課題内容

実行が止まっている間に depends_on や autopilot などの欄を外しても、再開と統合で worktree の古い個票の値が戻る。外した許可や先行の項目が復活する

## 2. 入力

- 0.23.4 に入れる。土台は v0.23.3 の hotfix/0.23.4
- 2026-12-31 に cli の src/exec/run/register-state.ts の overlayRegisterTicketLifecycle を読んで見つけた。`read_only` だけは PJR-65DF で直してある。ほかの欄は動かして確かめていない

## 3. 影響範囲

| 観点         | 影響                                                                                                  |
| ------------ | ----------------------------------------------------------------------------------------------------- |
| スコープ     | `exec run --register` の停止・再開・統合で、個票の Frontmatter を合わせる処理。本文の扱いは変わらない |
| スケジュール | 0.23.4 に入れる                                                                                       |
| コスト       | 追加の費用は無い                                                                                      |
| 品質         | 外した許可（`autopilot`）や先行の項目（`depends_on`）が復活し、意図しない実行や待ちが起こりうる       |
| 関係者       | 登録項目を実行する利用者                                                                              |

## 4. 対応方針

次を満たしたら完了とする。

- 先に、欄が戻ることをテストで再現している。再現しない欄は、その理由を対応結果に書く。
- 統合先で外した欄（省ける欄のすべて。`depends_on`・`autopilot`・`commit_type`・`due_on` など）が、再開・統合の後も外れたままになる。統合先で変えた値も、今までどおり統合先の値になる。
- executor が本文に書いた対応結果は、今までどおり残る。
- 欄を後から足したときに同じ漏れが起きないよう、欄の一覧から機械的に決まる形にするか、漏れを見つけるテストを足す。
- 新しい機能は足さない。変えるのは、この不具合に要る範囲だけにする。
- 全件のテストと lint は親の検証で確かめる。executor が流していないコマンドは、報告の `validations` に載せない。リポジトリ全体を調べる history-links の検査は流さない。
- 保護された設定と `CHANGELOG.md` は変えず、文案を個票の対応結果に書く。

## 5. 対応結果

### 5.1. 再現の結果

直す前のコードに、省ける欄のすべて（21 欄）を外す・変えるテストを流した。204 件のうち 65 件が失敗した（うち 1 件は、欄の一覧がまだ無いための失敗）。

| 経路                                                                        | 戻った欄                                                          |
| --------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| wait の後の同期、再開のときの個票の衝突の解決、元の版が無い個票の合わせ込み | 下の 14 欄                                                        |
| 対応結果を登録簿へ公開するときの合わせ込み                                  | 下の 14 欄と `read_only`                                          |
| 統合で、統合先だけにある記帳を個票へ写す処理                                | `sources`・`target_path`・`target_rulebook`（外す・変えるの両方） |

- 14 欄: `track`・`domains`・`difficulty`・`start_on`・`derived_from`・`depends_on`・`autopilot`・`commit_type`・`commit_scope`・`approach`・`targets`・`sources`・`target_path`・`target_rulebook`。
- 再現しなかった欄: `owner`・`registered_at`・`due_on`・`completed_at`・`block_reason`・`conclusion`。値が無いときに「欄を消す」と明示して写していたため、もともと戻らない。
- 再開の同期で個票が衝突しないときは、Git の merge が統合先の削除を取り込むため、どの欄も戻らない。戻るのは上の経路を通ったときである。

### 5.2. 直した内容

- 原因: 個票の値を写す処理が、値のある欄だけを書き、統合先に無い欄を消していなかった。
- `cli:src/register/item.ts`: 登録項目の欄の一覧を 1 つにまとめ、一覧のすべての欄を統合先に合わせる処理を足した。統合先に無い欄は消す。
- `cli:src/exec/run/register-state.ts` と `cli:src/register/ticket-response.ts`: 上の処理を使う。`read_only` だけの特別扱いは無くした。
- `cli:src/register/event-merge.ts`: `sources`・`target_path`・`target_rulebook` の変更も写す。
- 動きの変化: 統合先の個票の Frontmatter が壊れているときは、既定値で上書きせず、個票の場所を示すエラーにする。wait の後の同期では、今までの警告の経路に入り、worktree の個票を残す。

### 5.3. 再発防止

- 欄の型に足して一覧に足さないと、型検査が通らない。記帳の欄も、個票へ写すか対象外かを決めるまで通らない。
- schema だけに足すと、`cli:tests/src/exec/run/register-removed-fields.integration.test.ts` が落ちる。

### 5.4. 確認結果

- 直した後、上のテストがすべて通った。統合先の値になることと、executor の対応結果が残ることを確かめている。実際の Git の worktree で、衝突する再開の同期から統合までを通すテストも含む。
- 登録簿の単体テスト 969 件と、register の実行・worktree の統合テスト 473 件が通った。全件のテストと lint は親の検証で確かめる。

### 5.5. CHANGELOG に書く事項

- 区分: 修正
- 文案: 止まった `exec run --register` を再開・統合したときに、止まっている間に登録項目から外した欄（`depends_on`・`autopilot`・`commit_type` など）が、作業中の古い個票の値に戻ることがある問題を直しました。外した欄は外れたままになります。`sources`・`target_path`・`target_rulebook` の変更が統合で失われることがある問題も直しました（PJR-X7RF）。

### 5.6. 残る制約

統合のときに記帳の履歴を合わせられない場合（統合先だけに状態の遷移がある場合など）は、今までどおり実行の側の個票を採り、その旨を出力する。再開の同期から統合までの間に統合先で遷移と欄の変更が重なったときだけ起こるため、この項目では変えていない。コードで見ただけで、動かしては確かめていない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-65df-register-read-only-items]]: `read_only` だけを先に直し、ほかの欄を残課題とした項目。
