---
specdojo:
  id: prj-0001:pjr-ek56-branch-protection-no-bypass-docs
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-17T03:48:45Z"
  due_on: null
  completed_at: "2026-12-17T14:52:18Z"
  conclusion: 標準とガイドを、保護の例外を置かない方式にそろえ、cli の develop へ取り込んだ
  derived_from:
    - PJR-VD9B
    - PJR-2TX0
  commit_type: docs
  commit_scope: guide
---

# PJR-EK56 統合の標準とガイドを、保護の例外を置かない方式にそろえる

## 1. 概要

git-branching-standard をサービス名に依存しない決まりに直し、branch-workflow-guide を GitHub を正式な手順として、exec の成果は例外を置かず Pull Request で統合する方式（PJR-2TX0）に直す

## 2. 入力

- 利用者の決定（indie、2026-12-17）: 保護の例外は置かない（案 A）。決まりはサービス名に依存しない言葉で書き、サーバー側で強制できることを必須条件にする。設定の手順は GitHub を正式なものとして書く
- 利用者の決定（indie、2026-12-17）: プロダクトリポジトリは develop 1 本を推奨とし、プロダクト側に決まりがあればそれに従う
- 利用者の決定（indie、2026-12-17）: sync は人の承認なしで自動で取り込む。GitHub の自動マージには頼らず、手元で CLI が取り込み、リモートへは次の統合と一緒に入れる
- 0.19.0 に含める

## 3. 完了条件

- `cli:docs/ja/specdojo/standards/git-branching-standard.md` の統合・保護・sync の決まりが、特定のサービス名と機能名に依存しない言葉で書かれている。GitHub の機能（Pull Request・branch protection・Code Owners）は「GitHub では…」の例示に留め、設定の手順はガイドを参照する。
- 標準に、複数人・複数 actor 運用の統合ブランチと `main` では、直接の push の禁止、作成者以外のレビュー、検査の合格を**サーバー側で強制する**ことを必須条件として書いている。手元の hook や CLI の検査は補助であり、代わりにならないことも書いている。保護の例外（bypass）を置かない決まりは変えない。
- 標準の sync の決まりに、sync ブランチは人の承認なしで手元の統合ブランチへ自動で取り込むこと、リモートの統合ブランチへは次にレビューを経て統合する変更と一緒に入ること、最新の記帳が要る CI は処理の前に `specdojo register branch-merge` を流すことを書いている。
- 標準の「別リポジトリ構成のブランチ」で、プロダクトリポジトリは `develop` 1 本を推奨とし、プロダクト側に決まり（GitHub flow など）があればそれに従い `repos[].integration_branch` で宣言する、と書いている。プロジェクトリポジトリの決まりは変えない。
- `cli:docs/ja/specdojo/guides/branch-workflow-guide.md` が GitHub を正式な手順として扱い、専用の GitHub App・service account を bypass actor にする記述（保護の設定の表、説明、確認項目）が残っていない。ほかのサービスの手順は書かず、標準の必須条件を満たす設定に読み替えることだけを書く。
- 同ガイドに、複数人の運用で exec の成果を Pull Request で統合する手順がある。runner が現在のブランチへ統合する今の実装に合わせ、実装（`src/exec/run/`・`src/git/guarded-push.ts`）を読んで動くと確かめた手順だけを書く。動かない点があれば手順に書かず、対応結果に書く。
- 同ガイドの sync の説明を、手元での自動の取り込みと、自動でない場面の `register branch-merge` の手順に直している。今の実装で自動なのは `exec run --register --worktree` だけであり、ほかの実行を自動と書かない（広げる作業は別の項目で行い、文書もそこで直す）。
- 同ガイドの採点の記録（`docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.branch-workflow-guide.yaml`）の major をすべて直している。minor は同じ箇所か、誤りが明らかなものを直す。誤った指摘は直さず、理由を対応結果に書く。
- 登録簿運用ガイドなど、ほかの文書に同じ方式と食い違う記述があれば、直さずに一覧を対応結果に書く。見出しの名前と文書 ID は変えない。
- `CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に区分と文案を書く。保護された設定は変えない。
- `npm run lint:md` と `npm run lint:fm` を親の検証で通す。executor は、流していないコマンドを検証の欄に書かない。

## 4. 作業内容

| No  | 作業                                                                  | 担当         | 状態 | メモ                                                                                                |
| --- | --------------------------------------------------------------------- | ------------ | ---- | --------------------------------------------------------------------------------------------------- |
| 1   | 標準の統合・保護・sync・別リポジトリ構成の決まりを直す                | DEV          | done | `cli:docs/ja/specdojo/standards/git-branching-standard.md` を直した                                 |
| 2   | ガイドの保護・exec の統合・sync の手順と、採点の重い指摘を直す        | DEV          | done | `cli:docs/ja/specdojo/guides/branch-workflow-guide.md` を直した。major 5 件と minor 15 件に対応した |
| 3   | 差分を読み、手順を実装と照らし、両方を採点し直して develop へ取り込む | orchestrator | open | 採点の起動と取り込みは executor が実行できないため残す                                              |

## 5. 対応結果

### 5.1. 標準の変更

- 「レビュー単位」（作成者以外がレビューし、検査の合格を確かめてから merge する変更のまとまり）を定義し、統合・保護・sync の決まりをこの言葉で書いた。GitHub の機能名は「GitHub では」の例示だけに残し、設定の手順はガイドを参照する。
- 複数人・複数 actor 運用の統合ブランチと `main` で、直接の push・force-push・削除の禁止、作成者以外の承認、検査の合格、例外なしをサーバー側で強制することを必須条件にした。hook と CLI の検査は代わりにならないことも書いた。
- sync の自動の取り込み、リモートへは次のレビュー単位と一緒に入ること、CI が処理の前に `specdojo register branch-merge` を流すことを足した。形の検査の対象は、実装どおり `sync/register` に限って書いた。
- 複数人運用の exec は、`develop` から切った feature を分岐元・統合先とする形にした。runner が現在のブランチへ統合する実装に合わせるためで、ブランチの表、変更経路、3 層の表、削除の条件もそろえた。
- プロダクトリポジトリの `develop` 1 本を推奨にし、プロダクト側の決まりがあればそれに従って `repos[].integration_branch` で宣言する形にした。
- feature を切る前の条件を、「未 push の commit がない」から「手元だけにある commit が sync とリモートの取り込みの merge だけ」に変えた。前の条件は、sync の取り込みを次の統合まで手元に置く決定と両立しないため。

### 5.2. ガイドの変更

- 保護の設定を GitHub の設定名の表に直し、bypass actor の記述を説明・表・確認項目から外した。`develop` にも必須の検査を足した。sync ブランチを巻き込まない対象の指定と、merge commit だけを許可する設定も書いた。
- 節「複数人の運用で exec の成果を Pull Request で統合する」と「専用ブランチの記帳を取り込む」を足した。既存の見出しの名前と文書 ID は変えていない。
- 「独立した承認者がいない期間を扱う」の、緊急時に管理者の bypass で merge する手順を外し、承認を待つ形にした。例外を置かない決定と両立しないため。

採点の指摘への対応は次のとおり。誤りと判断した指摘はない。

| 指摘             | 対応                                                                                                      |
| ---------------- | --------------------------------------------------------------------------------------------------------- |
| F001・F014       | bypass actor の記述を外した。F014 が挙げた push の欠落と重複も、F011・F007・F008 の対応で直した           |
| F002             | `develop` 1 本を推奨、プロダクト側の決まりを優先、と標準とそろえた                                        |
| F007             | `develop` を明示した取り込みを「feature用worktreeを作る」の 1 か所にまとめ、ほかは参照にした              |
| F011             | リモートの `develop` を昇格の対象とし、未 push の commit と `main` の取り込みを確かめる手順にした         |
| F003・F018       | オーケストレーターの送り先を箇条書きにし、`repos[].preview_branch` を足した                               |
| F004・F019       | sync の説明を独立した節にし、適用範囲と `sync/routine-reports` を書いた                                   |
| F005・F009・F017 | 増える commit を場合ごとの表にし、畳み方と subject は参照にした。昇格で除外しない理由も経路によらず書いた |
| F006             | `guarded-push` を使えない `repos[].integration_branch` の値と、人が `git push` で送ることを書いた         |
| F008・F010       | 設定と過去の昇格区間の説明を参照に置き換えた                                                              |
| F012・F015・F016 | リモートの `develop` の取り込み、`main` を取り込む時点、`origin/main` を基準にした比較に直した            |
| F013・F020       | 検査のコマンドを示し、「本体の作業ツリー」に用語をそろえた                                                |

### 5.3. 実装と照らした結果

`src/exec/run/`・`src/exec/repo-integration.ts`・`src/shared/register-merge.ts`・`src/git/guarded-push.ts` を読んで確かめた。実際のリモートと agent を使った通しの実行はしていない。

- runner は現在のブランチの先端から exec ブランチを作り、同じ現在のブランチへ `--no-ff` で統合する。`develop` かどうかは検査しないため、feature の上でも動く。
- `register branch-merge` も現在のブランチへ取り込む。detached HEAD では止まる。自動で呼ぶのは、個票の実行では `exec run --register --worktree`（再開を含む）だけである。
- `guarded-push` は `feature/<project-id>/<topic>` を送れる。exec ブランチは送れないため、exec ブランチから直接 Pull Request を作る手順は書いていない。

手順に書かなかった、または注意として書いた動作は次のとおり。

- `--post-review`（`run.register_post_review`）は、Pull Request の統合より前に項目を `done` にし得る。設定で有効にすると、実行ごとに無効にするオプションはない。
- Schedule のタスクの `complete` は feature への統合の直後に共有される。ほかの利用者の手元では、成果が `develop` に入る前に後続のタスクが実行できる状態になり得る。
- `--integration-branch` は register の worktree 実行だけで使える。Schedule のタスクではプロダクトの統合先を実行ごとに変えられない。

### 5.4. ほかの文書の食い違い

直していない。

- `cli:docs/ja/specdojo/guides/exec-worktree-guide.md` の「標準手順」は、統合先を対象 project の `develop` とだけ書いている。複数人運用では feature になる。
- `cli:docs/ja/specdojo/guides/register-operation-guide.md` の「専用ブランチへの同期（v0.10.0）」は、記帳の専用ブランチを 2 本とし、`sync/routine-reports` を挙げていない。
- `cli:docs/ja/specdojo/guides/register-operation-guide.md` の「専用ブランチを `register_sync` から `sync` へ移し替える」は、取り込みの commit をリモートの `develop` へ入れると書くが、保護した `develop` では Pull Request が要ることに触れていない。
- オーケストレーターの本文（`cli:templates/` の claude・codex・antigravity・opencode と、`.agents/specdojo-orchestrator.agent.md` および各環境の写し）は、登録簿の記帳を `develop` へ直接 commit してよい、`exec run` の前に `develop` にいることを確認する、`todo` を `develop` へ入れておく、と書いている。単独運用の決まりで、複数人運用の条件がない。
- `cli:templates/agent-skills/specdojo-exec-in-session/SKILL.md` は、統合ブランチを出したまま runner の統合と記帳に使うと書いている。これも単独運用の決まりである。
- `docs/ja/projects/prj-0001/030-project-management/pm-orchestrator-playbook.md` の `handoff` の起票と close は、`develop` へ直接 commit してよいと書いている。sync を有効にした今の設定では専用ブランチに入る。

### 5.5. CHANGELOG に書く事項

区分は「変更」。文案は次のとおり。

- Git ブランチ運用標準とブランチワークフローガイドを、保護の例外を置かない方式にそろえました。複数人で運用する統合ブランチと `main` は、直接の push の禁止・作成者以外の承認・検査の合格をサーバー側で強制します。`exec` の成果は `develop` から切った feature の上で実行し、Pull Request で統合します。専用の GitHub App や service account を bypass actor にする手順は廃止しました。設定済みの場合は bypass の登録を外してください。プロダクトリポジトリの `develop` 1 本は推奨とし、プロダクト側の決まりがあればそれに従います（PJR-EK56）。

### 5.6. 残課題

- 標準とガイドの採点のやり直しと `develop` への取り込み（作業 3）。
- `--post-review` の close と Schedule の `complete` が Pull Request の統合より先に共有される動作を、今のまま注意で扱うか、実装で変えるかの判断。
- `sync` の自動の取り込みを `exec run --register --worktree` 以外へ広げる作業。文書もその項目で直す。

## 6. 関連ドキュメント

- [[prj-0001:pjr-2tx0-register-branch-remote-ssot|PJR-2TX0]]（保護の例外を置かず、sync だけを直接 push で共有する決定）
- [[prj-0001:pjr-cjqm-branch-protection-setup|PJR-CJQM]]（GitHub の保護の設定）
