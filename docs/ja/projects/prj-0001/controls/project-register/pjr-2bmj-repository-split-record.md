---
specdojo:
  id: prj-0001:pjr-2bmj-repository-split-record
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: note
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-21T10:22:15Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-21T12:29:28Z"
  conclusion: 2026-12-06〜12-08 のリポジトリの分割の経緯・下書き・監査・移した後の不具合 15 件・次の移行への助言をまとめた。移した後に起票した 266 件を見直して件数を確かめ、残る作業は無い
  derived_from:
    - PJR-S3PZ
---

# PJR-2BMJ specdojo を specdojo-specdojo・specdojo-cli・specdojo-vscode に分けた移行の記録

## 1. メモ

2026-12-06〜12-08 に `specdojo/specdojo` を、プロジェクト（`specdojo-specdojo`）・CLI（`specdojo-cli`）・VS Code の拡張（`specdojo-vscode`）の 3 つのリポジトリへ分けた移行の記録である。全文は、2026-12-31 に公開のリポジトリ `specdojo-research` へ移した。

- 詳しい記録（この note の全文を移したもの）: <https://github.com/specdojo/specdojo-research/blob/main/docs/ja/history/repository-split-record-2026-12.md>
- 経緯と教訓の分析: <https://github.com/specdojo/specdojo-research/blob/main/docs/ja/history/repository-split-2026-12.md>
- 縮める前の全文: <https://github.com/specdojo/specdojo-specdojo/blob/a2f102164/docs/ja/projects/prj-0001/controls/project-register/pjr-2bmj-repository-split-record.md>

要点:

- 分けた理由は、プロダクトとプロジェクトの文書が同居し、2 つ目の project のブランチに古い写しと設定の食い違いが残ったことである（PJR-DK3Q）。
- 履歴は引き継がず、旧リポジトリを残して新しく 3 つを作った。下書きを 13 回、毎回元から作り直し、別々の 2 つのモデルで監査した。
- 移した後に、分割が原因の不具合が 15 件見つかった。2026-12-20 までにすべて close した。
- 次の移行への助言は、下書きで普段の操作まで流すこと、導入のしかたを本番にそろえること、記録に残すパスとその場で開くパスを分けることなど、8 つある。

## 2. 背景・文脈

移した後 2 週間で下書きと旧リポジトリの作業用のファイルを片付ける予定（PJR-VC41）のため、経緯と規模を先にまとめて残す。本文（メモの節）は [[prj-0001:pjr-dacr-write-repository-split-record|PJR-DACR]] で書いた。

オーケストレーターが 2026-12-21 に、旧リポジトリ・下書きの git の履歴とログ、登録簿の個票から集めた事実。日時は日本時間（JST）。個票の Frontmatter の `registered_at`・`completed_at` は UTC のため、JST は 9 時間を足す。「不明」は確かめられなかったこと、「推測」は記録に理由が書かれておらず前後から読んだことを表す。下書きの置き場（`staging*`）とログは git の管理外で、片付ける予定のため、ここに残す。

### 2.1. 規模

| リポジトリ                                    | commit 数（移行時） | 追跡ファイル数 |
| --------------------------------------------- | ------------------- | -------------- |
| 旧 `specdojo/specdojo`（凍結点 `16629f3c48`） | 21,810              | 29,134         |
| `specdojo-cli`（最終の下書き）                | 履歴なしで開始      | 1,854          |
| `specdojo-specdojo`（最終の下書き）           | 履歴なしで開始      | 27,318         |
| `specdojo-vscode`（最終の下書き）             | 履歴なしで開始      | 30             |

- 旧リポジトリの数は HEAD（`project/prj-0001/develop`）から数えた。振り分けのログは、元の 29,134 を cli 1,851・project 27,318・拡張 27・どこにも入れない 11 とした。合計が元より多いのは、両方に置くファイルがあるため（推測）。最終の数との差は、設定の追加による。
- 下書きは `make_drafts.py`（約 880 行、git の管理外）で毎回同じ手順で作った。1 回の作成と検査に約 10〜30 分かかった（ログの時刻から）。

### 2.2. 時系列

| 日時（JST）      | 出来事                                                                          | 根拠                            |
| ---------------- | ------------------------------------------------------------------------------- | ------------------------------- |
| 2026-12-06 09:00 | 分けるかの decision（PJR-DK3Q）を起票し、同じ日に案 E（新しく作って移す）に決定 | PJR-DK3Q                        |
| 2026-12-06 15:31 | 移す作業（PJR-S3PZ）を起票                                                      | PJR-S3PZ                        |
| 2026-12-06 23:36 | 最初の下書き（staging）                                                         | 下書きの git                    |
| 2026-12-07 朝    | 監査（PJR-R2R4）の対応 B1〜B4 と、Fable（PJR-6MVW）・sol（PJR-BNMA）の再監査    | 各個票                          |
| 2026-12-08 朝    | 完成形の下書き（staging7）を Fable・sol が監査。2 つとも「公開へ進めない」      | PJR-4KJE                        |
| 2026-12-08 朝    | 戻し方を staging8 で 1 回試す                                                   | PJR-S3PZ の対応結果             |
| 2026-12-08 昼    | 直した下書き（staging10）を再監査                                               | PJR-4KJE                        |
| 2026-12-08 18:55 | 旧リポジトリの最後の commit（凍結点）                                           | 旧リポジトリの git              |
| 2026-12-08 19:48 | 本番の 3 つのリポジトリの最初の commit                                          | 各リポジトリの git              |
| 2026-12-08 夜    | v0.15.0 の公開（タグの commit は 20:44）                                        | `specdojo-cli` の git・PJR-S3PZ |
| 2026-12-09       | prj-0002 を `specdojo-specdojo` へ移す                                          | PJR-S3PZ の作業 13              |
| 2026-12-10 朝    | v0.15.1 の公開（タグの commit は 06:02）、PJR-S3PZ を close（07:37）            | `specdojo-cli` の git・PJR-S3PZ |

### 2.3. 下書きを作り直した経緯

本番の前に 11 回、本番の当日に 2 回、合わせて 13 回作った。どれも元の commit から作り直し、前の下書きを直して使うことはしていない。

| 下書き         | 作った時刻（JST）  | 元の commit  | したことと結果                                                                                                                                                             | 次につながったこと                                                |
| -------------- | ------------------ | ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| staging        | 12/06 23:36        | `b45b6ff7cc` | 初めて 3 つに分けて全件のテストを流した。拡張のソースや prj-0001 の文書を読むテストが落ちた                                                                                | PJR-AV74（検査とテストの実行先を整える）を起票                    |
| staging2       | 12/07 07:49        | `19ad5edb4b` | AV74 の 1 回目の後。`projects` を空にした cli で grade のテスト 19 件が落ちた。文書サイトの組み立ても 2 回止まり、3 回目で通った                                           | PJR-AV74 に 2 回目の完了条件を足した                              |
| staging3       | 12/07 08:37        | `bcfa3cf697` | AV74 の 2 回目の後。単体テスト 5,547 件と文書サイトの組み立てが通った                                                                                                      | PJR-AV74 を close し、Fable・sol の再監査へ進んだ                 |
| staging4       | 12/07 22:28        | `51718070e2` | tarball と VSIX も作る形にした。写しのずれを確かめるテスト 2 件が、拡張の無い cli で落ちた。project 側の git は作られていない（途中で止めたと見られる。推測）              | PJR-G67A を開き直した                                             |
| staging5       | 12/07 22:35〜23:09 | `51718070e2` | 初めて下書きの中で `exec run` を流した（PJR-0MW4）。1 回目は `commit_hook_skips` の指し方、2 回目は fallback の agent の指定で始まらず、3 回目で review まで進んだ         | 設定の漏れ 2 件を PJR-S3PZ に入れ、PJR-VNK4 を起票。G67A を close |
| staging6       | 12/07 23:28〜23:52 | `5215e1c488` | カタログのパスの書き換えを初めて当てた。`evidence_refs` が残って `catalog validate` がエラー、`exec run`（PJR-DH8W）は worktree の準備の `specdojo build` で停止           | 対応表を直し、PJR-VNK4 を close、PJR-V0M7 を起票                  |
| staging7       | 12/08 06:41〜07:10 | `d2ec2bca3b` | 書き換えの後の build と `exec run`（PJR-DFT9）が通り、最初の完成形になった。Fable と sol が監査した                                                                        | 指摘 18 件（PJR-4KJE）。PJR-207X・PJR-H6QK などを起票             |
| staging8       | 12/08 07:58〜08:34 | `9e21fab2c8` | 戻し方を試した。patch は 3 つとも当たった。`exec run`（PJR-FXT1）は、親が通した cli の検査を runner が未実行と判定して waiting                                             | PJR-20P2 を起票                                                   |
| staging9       | 12/08 08:41〜09:09 | `d297c0c5d2` | Job の定義の直しを入れて作り直し、`exec run`（PJR-KCM5）が review まで進んだ                                                                                               | Job の直し方を PJR-S3PZ の作業 22 に書いた                        |
| staging10      | 12/08 12:12〜12:34 | `ea4d796ac7` | 監査の指摘を直した形で再監査。`.devcontainer` のパスの書き換えで `catalog validate` がエラーになり、書き換えの後の build も止まった                                        | 再監査の指摘を手順に入れ、`.devcontainer` を対応表から外した      |
| staging11      | 12/08 12:52〜13:45 | `2fee73d35c` | `exec run`（PJR-B5A4）が通った。`grade run` は 1 回目にパスを範囲の外と判定して停止、2 回目は観点の印が無く失敗、3 回目で 1 件を採点できた                                 | PJR-3VG0 を起票し、確かめて close                                 |
| staging-final  | 12/08 19:01〜19:07 | `16629f3c48` | 凍結点から作った。cli と拡張の検査が通ったところで、オーケストレーターが止めた。旧リポジトリと旧サイトの URL が cli に残っていると分かり、スクリプトに書き換えを足したため | URL の書き換えを入れて staging-final2 で作り直した                |
| staging-final2 | 12/08 19:48〜22:26 | `16629f3c48` | 本番に使った下書き。検査が通り、この最初の commit が本番の 3 つのリポジトリの最初の commit になった。統合ブランチの形も `exec run`（PJR-X8J3）で確かめた                   | push と v0.15.0 の公開                                            |

下書きの中で起票した試しの項目（PJR-0MW4・DH8W・DFT9・FXT1・KCM5・B5A4・X8J3）は、本番の登録簿には無い。

### 2.4. 下書きと監査で、移す前に見つけて直した不具合

| 項目     | 内容                                                               | 見つけた場面 |
| -------- | ------------------------------------------------------------------ | ------------ |
| PJR-AV74 | テストが拡張のソースや prj-0001 の文書に頼っていた                 | staging・2   |
| PJR-GH64 | 移した grade の結果の path が読めない                              | sol の再監査 |
| PJR-G67A | 拡張のテストが cli の側にあり、写しの検査が拡張の無い cli で落ちる | 再監査・4    |
| PJR-VNK4 | `catalog validate` が `cli:` のパスを解決できない                  | staging5     |
| PJR-V0M7 | `catalog build` が `repos` を渡さずに検査して止まる                | staging6     |
| PJR-207X | リリースの道具が統合ブランチを決め打ちしている                     | 監査         |
| PJR-H6QK | 拡張の README の手順が、分けた後のリポジトリで完結しない           | 監査         |
| PJR-20P2 | runner が `(in <repo>)` の形の検証を照合できない                   | staging8     |
| PJR-3VG0 | `grade run` が隣のリポジトリの文書を解決できず、評価者も読めない   | staging11    |

### 2.5. 移した後に見つかった不具合と直し

分割と関係がはっきりしているもの。日付は起票の日（JST）。原因と直しの詳しい内容は各個票にある。

| 項目     | 起票  | 内容                                                                                                          | close |
| -------- | ----- | ------------------------------------------------------------------------------------------------------------- | ----- |
| PJR-A9S4 | 12/08 | plan の規約の写しの `cli:docs/...` を対象と数え、cli を変えない `exec run --register` がすべて waiting になる | 12/08 |
| PJR-30W3 | 12/08 | 移行の入口が `npm link` などの symlink 経由の起動で、何もせず終了コード 0 で終わる                            | 12/09 |
| PJR-C9ST | 12/09 | 規約の写しに書くテンプレートのパスを、実行中の CLI のパッケージから読む形に直す                               | 12/09 |
| PJR-D209 | 12/09 | worktree で `npm link` の依存が公開版に戻り、1 回の run で CLI の版が混ざる                                   | 12/09 |
| PJR-VYYF | 12/09 | event のファイルの schema のパスが固定の段数で、`specdojo-specdojo` で切れている                              | 12/10 |
| PJR-F8KT | 12/09 | cli を変えない run でも、cli の `develop` に空の merge が入る                                                 | 12/10 |
| PJR-AP0P | 12/09 | prj-0002 の develop で、prj-0001 の一覧の欠けにより index の生成が止まる                                      | 12/10 |
| PJR-G24N | 12/10 | 文書サイトの組み立てで、project の生成物への wikilink 32 件が解決されない                                     | 12/10 |
| PJR-5T1G | 12/11 | executor からの再開で、プロダクト側の対象のパスが接頭辞なしだと一致せず止まる                                 | 12/11 |
| PJR-SNAT | 12/13 | `grade run --worktree` が、プロダクト側の文書のパスを worktree の場所から数えて記録する                       | 12/13 |
| PJR-QQRN | 12/13 | PJR-SNAT の直しで、`grade run --worktree` の executor が文書を読めなくなった（0.17.0 からの退行）             | 12/16 |
| PJR-ERGC | 12/13 | 別のリポジトリに同じ ID の project があると、受信箱と参照で起票元を区別できない                               | 12/13 |
| PJR-9M2Z | 12/14 | cli の `catalog-build` の hook が、project の設定が無いため必ず失敗する                                       | 12/14 |
| PJR-GDS0 | 12/16 | 文書サイトが採点の記録を自分のリポジトリの中だけで探し、grade の要約が消える                                  | 12/17 |
| PJR-2SHA | 12/20 | 型から作った YAML の modeline が分ける前の相対パスを指し、利用者のリポジトリで VS Code が schema を読めない   | 12/20 |

- 移した当日に見つけた小さな漏れは PJR-S3PZ の対応結果「移した結果」と、PJR-4FZY（監査の指摘 23 件の後始末。SPL-01〜06 を含む）にある。
- 不具合ではなく、分けた後の運用で足した機能: PJR-H3WP・PJR-J0WP（`guarded-push` の範囲）、PJR-56GF・PJR-2TQS（project の文書のサイト）、PJR-3KWM・PJR-AHZK（プロダクトへの commit の形）。
- 分割とは関係が薄いもの: PJR-3CTY（Windows のテスト。分けた後の PR の CI で見つけた）、PJR-J6YD（実行記録の絶対パス。前からあった）、PJR-6W0G（routine の同期への移行）。
- 一覧は、移した後（2026-12-08 18:00 から）2026-12-21 までに prj-0001 の登録簿へ起票した 266 件の題をすべて見て、関係がありそうなものは個票を読んで選んだ。
- 数に入れていない、ほかの project の直し: 製品の紹介サイト（specdojo-lp）のリンクが旧リポジトリと旧サイトを指していた（prj-0002 の PJR-QN3P。12/10 起票、12/11 close）。分けた 3 つのリポジトリの外にある。
- 分割の後に見つかったが、原因が別のもの: PJR-0EY5（agy に読み取りの場所を渡していない）、PJR-HWRM（ほかの project の項目を同期ブランチで探さない）、PJR-21C5（作業ツリーに文書の無い project で全体の build が止まる）、PJR-01H2（worktree で元のチェックアウトの手元設定を読む）。

### 2.6. 根拠の個票

- 判断: PJR-DK3Q（分ける決定と選ばなかった案）、PJR-PEZN（別リポジトリ構成の決定）。
- 前の準備: PJR-WAXV・PJR-2H8W・PJR-4GAB・PJR-WW5X・PJR-W008・PJR-8FC9・PJR-AR0N・PJR-GYVS・PJR-T9ZS。
- 監査: PJR-R2R4、PJR-6MVW（Fable）、PJR-BNMA（sol）、PJR-4KJE（下書きの監査）。
- 移す作業: PJR-S3PZ（作業表・戻し方・移した結果）、引き継ぎ PJR-VC41・PJR-JY70。
- 移した後: PJR-4FZY、PJR-W1DB（v0.15.1）。

## 3. フォローアップ

- 残る作業は無い。公開の事例にするときは、別の項目を起票し、内部の項目 ID を外して読み手向けに短くまとめ直す。
- 分割が原因の不具合がさらに見つかったら、この note を開き直して「移した後に見つかった不具合と直し」の表へ足す。

## 4. 関連ドキュメント

- [[prj-0001:pjr-s3pz-move-to-split-repos|PJR-S3PZ]]（移す作業。作業表・戻し方・移した結果）
- [[prj-0001:pjr-4kje-draft-audit-results|PJR-4KJE]]（移す前の下書きの監査の結果）
- [[prj-0001:pjr-4fzy-post-split-audit-cleanup|PJR-4FZY]]（移した後に直したもの）
