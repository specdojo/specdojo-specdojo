---
specdojo:
  id: prj-0001:xep-t-doc-grade-1216-mdmh-20261217t000856z-95c57d8b
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-MDMH
  name: "採点の指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/standards/git-branching-standard.md
---

# Edit Plan: T-DOC-GRADE-1216-MDMH

## 1. このフェーズで行うこと

採点（grade）の指摘を直す。指摘の正本は execution/grade/results/ の対象文書の記録である。 blocker と major はすべて直す。minor は、同じ箇所を直すときや、誤りが明らかなときに直す。 指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。 決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、 result の申し送りに「判断が要る指摘」として、食い違う 2 つの記述と選択肢を書く。 今の実装や正本に合わせて古い記述を直すことは、決まりの変更に当たらない。 分量を増やして解かない。同じ判断の言い直しは 1 か所にまとめ、ほかは章タイトルの参照にする。 記法の説明としての _TODO_ などの目印は残してよい。 Markdown の検査（markdownlint）で止まらないよう、コードスパンの内側の端に空白を置かず、素の URL は山括弧で囲む。 判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。 ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。見出しの名前を変える必要があれば、参照元を result に書く。

## 2. 対象成果物

- `name`: Git ブランチ運用標準
- `depends_on`:
  - [[specdojo:standard-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: ブランチの種類・名前・統合の決まりを定める
- `path`: `cli:docs/ja/specdojo/standards/git-branching-standard.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-MDMH/20261217T000856Z-95c57d8b/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. owner ロールとしての記述ポイント

frontmatter の `owner` に記載された role の視点で成果物を記述する。owner ロールの責務と、そのロールが重視するレビュー観点は次のとおり。

- owner role: **DEV（Developer）**
- 責務: CLI、schema、生成・検証処理などの実装・設定・技術的変更作業を担う。実装タスクが継続増加した場合に専任化を検討する。

このロールが重視するレビュー観点:

- 実装・設定作業への接続: 実装、設定、変更作業に必要な入力、制約、完了条件が読み取れるか。
- 技術的変更影響: 変更が既存成果物、schema、生成処理、コマンド、運用手順へ与える影響が識別されているか。
- 技術検証可能性: 実装・設定変更後に確認すべき lint、schema、build、生成コマンドが分かるか。

## 4. 進め方

fully-guided は既存成果物の磨き込み専用である。雛形からの下書きや、調査して新しい値を選ぶ作業は draft で行う。対象成果物が未作成、または文脈だけの状態なら、下書きが必要なことを result に記録し、draft へ申し送る。

成果物内に `_CONTEXT_:` が残っている場合は、その指示を本文へ反映・削除せず、元の指示、未反映の箇所、必要な下書きを論点として result の `進め方と型の適用` セクションに残し、draft へ申し送る。executor / reporter pipeline では報告の `handoff` に記載し、reporter と runner が result へ転記する。

対象成果物に必要と宣言された rulebook / recipe / sample は、指定されたファイルを実際に読み込んだうえで、次の役割に沿って参照する。読み込まずに記憶や推測で代替しない。

参照ファイル（成果物カタログの rulebook ID と rulebook frontmatter から解決。`_MISSING_` は `undecided`、`not-needed`、未整備、または `kind: generated` による非適用を表す。fully-guided では通常 `not-needed` の項目だけが該当する）:

- rulebook: `_MISSING_`
- 併せて適用する rulebook（記法など）: _MISSING_
- recipe: `_MISSING_`
- sample: `_MISSING_`

1. rulebook: `_MISSING_` でなければ指定された rulebook を読み込み、成果物が必須要素をすべて満たし、禁止事項に抵触していないかを構造面の基準として確認する。
2. 併せて適用する rulebook: `_MISSING_` でない場合は各ファイルを読み込み、記法など主 rulebook が委譲したルールに従う。主 rulebook と矛盾する場合は主 rulebook を正とする。
3. recipe: `_MISSING_` でなければ指定された recipe を読み込み、示された問い・観点・深掘り手順に沿って内容を組み立てる。
4. sample: `_MISSING_` でなければ指定された sample を読み込み、rulebook の要求を満たす完成例の形式（章・表・記述の粒度）を確認する。sample は形式の参照に限って使い、sample の業務内容・固有名詞・値を対象成果物へ転記しない。

磨き込みでは template は読み込まない。粒度・文体・表現・章構成は、既存の対象成果物を基準としてそろえる。sample は既存の対象成果物に該当する記述が無い箇所や、rulebook の要求を形式に落とす方法が判断できない箇所の参考に限る。既存の対象成果物と sample の形式が異なる場合は、rulebook の許容範囲内である限り既存の対象成果物を優先する。書き方が複数の文書間で矛盾する場合は rulebook を正とする。

### grade result から展開された finding

- F001 \[minor/vp-po-decision-readiness; line=133; anchor=``"単独運用の間は、層3の記帳を `develop` へ直接 commit する今の方式でよいです。複数人・複数 actor 運用へ移る準備（register ブランチの作成、CLI と runner の対応、hook と CI。PJR-2TX0 の後続の項目）が終わってから、既定を register ブランチへ切り替えます。移る前に branch protection と register ブランチを準備します。準備できない猶予期間は単独運用の条件を複数人運用へ流用せず、対象、理由、期間、復帰条件を project register に記録します。"``; cause=document\]: `複数人運用へ移る残作業を「PJR-2TX0 の後続の項目」とだけ示し、済んだものと残るものを区別していないため、既定を切り替えてよいかを本文だけで判断できない。残る前提条件を確認項目として列挙する必要がある。`
- F002 \[minor/vp-ba-requirements-completeness; line=203; anchor=`"## 6. ブランチの完了・削除"`; cause=document\]: ``完了・削除の表に feature、exec、project develop しかなく、種類の表で定義した hotfix、sync と常設の `worktree/＜name＞` の削除・保持の条件がない。hotfix は `main` と `develop` の両方への取り込み後、sync は常設で保持するなどの条件を加える必要がある。``
- F003 \[major/vp-arc-cross-document-consistency; line=109; anchor=``"- sync ブランチは `project/<project-id>/sync/register` と `project/<project-id>/sync/exec-events` の 2 本とし、リモートを正本とします（PJR-EVWA の決定）。"``; cause=document\]: ``本文は sync ブランチを `sync/register` と `sync/exec-events` の 2 本とするが、specdojo:specdojo-config-reference は種類を `register`・`exec-events`・`routine` とし、lease 用の `project/＜project-id＞/sync/routine` と報告用の `-reports` ブランチを定める（`src/shared/register-branch.ts` も同様）。lease のブランチは統合ブランチへ取り込まないため、種類の表の「`develop`（一方向）」とも合わない。routine の 2 ブランチと統合の有無を反映する必要がある。``
- F004 \[major/vp-arc-cross-document-consistency; line=172; anchor=``"- 複数人・複数 actor 運用の `project/<project-id>/develop` には branch protection を設定します。人または対話型 agent が内容を書いた feature は Pull Request を必須とし、exec の成果も Pull Request で統合し、bypass を許可する actor は置きません。register の記帳は register ブランチで扱い、`develop` へは一方向の merge で入ります（承認ゲートの適用範囲は `承認ゲートと PR 強制条件` を参照）。"``; cause=document\]: ``本文は複数人運用の exec の成果も Pull Request で統合し bypass の actor を置かないとするが、specdojo:branch-workflow-guide の「CODEOWNERS と branch protection を設定する」は統合専用の GitHub App または service account を bypass actor に指定して `exec → develop` を通すと定める。保護設定が正反対になるため、どちらかに揃える必要がある。``
- F005 \[minor/vp-arc-cross-document-consistency; line=58; anchor=``"プロジェクトリポジトリとプロダクトリポジトリを分けた構成（[[specdojo:docs-structure-guide|ドキュメント構成ガイド]] の「別リポジトリ構成」）では、どちらのリポジトリも統合ブランチを `develop` 1 本にします。"``; cause=document\]: ``本文は別リポジトリ構成のどちらのリポジトリも統合ブランチを `develop` 1 本にすると定めるが、specdojo:branch-workflow-guide の「プロダクトリポジトリの統合先を指定する」はプロダクト側にブランチ戦略を求めず、GitHub flow のトピックブランチも `repos[].integration_branch` に指定できるとする。`develop` 1 本が必須か推奨かを明示する必要がある。``
- F006 \[minor/vp-arc-cross-document-consistency; line=243; anchor=``"- 関連する登録簿項目がある場合は、body の末尾に `Refs: PJR-XXXX` を記載します。個票が判断の SSOT であり、commit からの追跡経路を残すためです。"``; cause=document\]: ``本文は `Refs: PJR-XXXX`（修飾なし）を規定するが、specdojo:docs-structure-guide は `Refs: ＜project-id＞:＜item-id＞` を付けるとし、修飾なしは過去の形で別 project の同じ ID にも一致し得ると説明する。複数の project が `develop` を共有する構成で追跡先が曖昧になるため、修飾形に揃える必要がある。``
- F007 \[major/vp-arc-conciseness; line=172; anchor=``"- 複数人・複数 actor 運用の `project/<project-id>/develop` には branch protection を設定します。人または対話型 agent が内容を書いた feature は Pull Request を必須とし、exec の成果も Pull Request で統合し、bypass を許可する actor は置きません。register の記帳は register ブランチで扱い、`develop` へは一方向の merge で入ります（承認ゲートの適用範囲は `承認ゲートと PR 強制条件` を参照）。"``; cause=document\]: `層 2 の変更は Pull Request でレビューして統合するという同じ判断を、3 層の表（102 行）、運用規模の表（128 行）、本行、承認ゲートの章（226 行と 234 行）の 5 か所で言い直している。squash / rebase merge の禁止も 137、151、171、262 行で繰り返す。それぞれ 1 か所を正とし、ほかは章タイトルの参照に置き換えられる。`
- F008 \[minor/vp-arc-conciseness; line=118; anchor=``"CLI の専用ブランチ経路は v0.10.0 の `sync`（1 本にまとめる互換の形は `register_sync`）で明示的に有効にします。1 回の操作が両方へ書く場合は `sync/register` を先に、`sync/exec-events` を後に 1 本ずつ書きます。register の `--commit`、schedule の実行イベント、register runner の状態遷移と対応結果は、共通の Git 同期接点で別 worktree・排他・rebase・push を扱います。executor の個票編集は検証後・exec の commit 前に転送し、push 成功後に実行元の個票を HEAD の内容へ戻します。同期対象外のファイルは記帳前と push 前に拒否し、同期失敗時はローカルの記帳を保持して復旧まで後続の同期を止めます。設定と初期作成・復旧の手順は [[specdojo:specdojo-config-reference|設定リファレンス]] と [[specdojo:register-operation-guide|登録簿運用ガイド]] を参照してください。develop への一方向の取り込みは `register branch-merge` が行い、`exec run --register --worktree` は worktree を作る前と統合後に取り込みます。develop での直接の変更は `register branch-guard` で検出します。手順は [[specdojo:command-reference|CLI コマンドリファレンス]] を参照してください。register のブランチへの push は `register branch-check` が pre-push の hook と CI で検査します。CI への検査の組み込みなど、複数人運用への移行準備は別途必要です。"``; cause=document\]: ``書き込みの順序、排他、rebase、個票の転送、失敗時の保持、`branch-merge` の実行時機という CLI の挙動を 1 段落で再掲している。specdojo:register-operation-guide の専用ブランチへの同期の節に同じ内容があるため、規範に要る「一方向の merge」「範囲外のファイルの拒否」だけを残して参照に置き換えられる。``
- F009 \[minor/vp-arc-conciseness; line=133; anchor=``"単独運用の間は、層3の記帳を `develop` へ直接 commit する今の方式でよいです。複数人・複数 actor 運用へ移る準備（register ブランチの作成、CLI と runner の対応、hook と CI。PJR-2TX0 の後続の項目）が終わってから、既定を register ブランチへ切り替えます。移る前に branch protection と register ブランチを準備します。準備できない猶予期間は単独運用の条件を複数人運用へ流用せず、対象、理由、期間、復帰条件を project register に記録します。"``; cause=document\]: ``単独運用では層 3 を `develop` へ直接 commit してよいという判断を、3 層の表（103 行）と運用規模の表（130 行）に続けて述べ直している。移行条件だけを残せる。``
- F010 \[minor/vp-arc-single-responsibility; line=238; anchor=`"## 9. commit メッセージ規約"`; cause=document\]: `commit メッセージ規約は、ブランチの命名・統合方向・保護とは独立に参照・更新され、利用時点も commit 作成時で異なる。境界候補は commit メッセージの標準への分離で、分ける場合は本書からの参照と標準の一覧への追加が要る。同居させるなら冒頭の対象範囲に commit 規約を含める必要がある。`
- F011 \[major/vp-dev-implementation-readiness; line=131; anchor=``"| feature を切る前の project `develop` のリモート反映 | リモートや Pull Request を使わない場合は省略できる                                                                                              | 必須。ローカル先端を push し、リモートの `develop` と一致することを確認してから feature を切る                         |"``; cause=document\]: ``複数人運用では feature を切る前にローカルの `develop` の先端を push することを必須とする一方、129 行は project `develop` への人の直接 push を禁止している。両方を満たす手順がないため、「リモートの `develop` を取り込み、未 push の commit がないことを確かめる」など、保護と両立する条件に直す必要がある。``
- F012 \[minor/vp-dev-testability; line=184; anchor=`"printf '%s\\n' 'refs/heads/local LOCAL refs/heads/main REMOTE' \\"`; cause=document\]: ``確認コマンドの `tools/protect-main-push.mjs` は SpecDojo 本体のリポジトリにだけあり、`init —lefthook` が配る入口は `tools/specdojo-pre-push.mjs —protect-main` である。配布先の利用者は記載どおりに確認できないため、本体専用と明記するか、配布される入口での確認方法を示す必要がある。``
- F013 \[major/vp-qe-done-criteria; line=109; anchor=``"- sync ブランチは `project/<project-id>/sync/register` と `project/<project-id>/sync/exec-events` の 2 本とし、リモートを正本とします（PJR-EVWA の決定）。"``; cause=document\]: ``記述が今の実装・正本と食い違わないという条件を満たさない。sync の種類に routine がなく、exec の統合方式と `Refs:` の形式も関連ガイドと異なる。``
- F014 \[minor/vp-qe-done-criteria; line=153; anchor=`"#### 適用範囲（本方式が有効になる時点）"`; cause=document\]: `記述標準が求める番号付き見出しと章タイトルでの参照を守っていない。番号のない見出しが本行にあり、226 行は「4.1 の層2」と番号で参照している。`
- F015 \[minor/vp-qe-verifiability; line=167; anchor=``"- `main` の更新は project `develop` へ定期的に mergeし、長期間の乖離を避けます。"``; cause=document\]: `` `main` を project `develop` へ「定期的に」取り込み「長期間の乖離」を避けるとあるが、時機も上限もなく守れたかを判定できない。「昇格の前と、`main` に昇格があった後の次の feature 作成前」のような契機を示す必要がある。 ``
- F016 \[major/vp-qe-omissions-consistency; line=267; anchor=``"| 自動 `exec → develop` 統合に PR 承認ゲートを課す         | 自動実行を止め、承認境界を過剰に内側へ広げるため   |"``; cause=document\]: ``禁止事項は自動 `exec → develop` 統合に PR 承認ゲートを課すことを禁じ、235 行も PR ゲートをその内側に置かないとするが、101 行と 172 行は複数人運用の exec の成果を Pull Request で統合し bypass も置かないと定める。承認なしの PR を許すのか、禁止が単独運用に限るのかを明示して矛盾を解く必要がある。``
- F017 \[minor/vp-qe-omissions-consistency; line=37; anchor=``"- 既存の `feature/<topic>` は進行中の作業が完了するまで使用できます。新規作成する feature には project ID を含めます。"``; cause=document\]: `` `feature/＜topic＞` は進行中の作業が終わるまでの旧形式とし、新規の feature には project ID を含めるとするが、197 行はプロダクトリポジトリの `feature/＜topic＞` を通常の送信対象として認める。63 行の作業ブランチの表にもこの形がないため、プロダクトリポジトリで新規に使えるかを明示する必要がある。 ``
- F018 \[minor/vp-qe-omissions-consistency; line=133; anchor=``"単独運用の間は、層3の記帳を `develop` へ直接 commit する今の方式でよいです。複数人・複数 actor 運用へ移る準備（register ブランチの作成、CLI と runner の対応、hook と CI。PJR-2TX0 の後続の項目）が終わってから、既定を register ブランチへ切り替えます。移る前に branch protection と register ブランチを準備します。準備できない猶予期間は単独運用の条件を複数人運用へ流用せず、対象、理由、期間、復帰条件を project register に記録します。"``; cause=document\]: `CLI と runner の対応を「終わってから」切り替える未了の準備として挙げるが、118 行は CLI の専用ブランチ経路が v0.10.0 から有効にできると述べている。実装済みの準備を外し、残る条件だけにする必要がある。`
- F019 \[minor/vp-ux-readability; line=118; anchor=``"CLI の専用ブランチ経路は v0.10.0 の `sync`（1 本にまとめる互換の形は `register_sync`）で明示的に有効にします。1 回の操作が両方へ書く場合は `sync/register` を先に、`sync/exec-events` を後に 1 本ずつ書きます。register の `--commit`、schedule の実行イベント、register runner の状態遷移と対応結果は、共通の Git 同期接点で別 worktree・排他・rebase・push を扱います。executor の個票編集は検証後・exec の commit 前に転送し、push 成功後に実行元の個票を HEAD の内容へ戻します。同期対象外のファイルは記帳前と push 前に拒否し、同期失敗時はローカルの記帳を保持して復旧まで後続の同期を止めます。設定と初期作成・復旧の手順は [[specdojo:specdojo-config-reference|設定リファレンス]] と [[specdojo:register-operation-guide|登録簿運用ガイド]] を参照してください。develop への一方向の取り込みは `register branch-merge` が行い、`exec run --register --worktree` は worktree を作る前と統合後に取り込みます。develop での直接の変更は `register branch-guard` で検出します。手順は [[specdojo:command-reference|CLI コマンドリファレンス]] を参照してください。register のブランチへの push は `register branch-check` が pre-push の hook と CI で検査します。CI への検査の組み込みなど、複数人運用への移行準備は別途必要です。"``; cause=document\]: `1 段落に有効化、書き込み順、排他、個票の転送、失敗時の扱い、取り込み、検査、移行準備の 8 論点が続き、守るべき規範と CLI の挙動の説明を見分けにくい。規範だけを箇条書きにする必要がある。`
- F020 \[minor/vp-ux-readability; line=107; anchor=`"複数人運用の層3は、次の方式で扱います（PJR-2TX0 の決定。PJR-11EX の統合専用 actor の方式は置き換えられました）。"`; cause=document\]: `` `PJR-2TX0`、`PJR-11EX`、`PJR-EVWA` という内部の登録簿 ID を決定の根拠として示すが、配布先の読者は個票を参照できず、置き換えられた旧方式への言及も現在の規則の理解に寄与しない。決定の理由を短く書くか、ID を外す必要がある。 ``
- F021 \[minor/vp-ux-user-flow; line=153; anchor=`"#### 適用範囲（本方式が有効になる時点）"`; cause=document\]: `「適用範囲（本方式が有効になる時点）」だけ番号がなく、冒頭の「目的・適用範囲」とも紛らわしい。番号を付け、昇格方式の適用開始であることが分かる見出しにする必要がある。`
- F022 \[minor/vp-ux-language-consistency; line=110; anchor=``"- `sync/register` には登録簿の個票とイベント（`controls/project-register/`）を、`sync/exec-events` には schedule の実行のイベント（`execution/exec/events/` の claim・complete など）を置きます。どちらも自分の範囲の外のファイルを含めません。以下の「register ブランチ」は、register の記帳では `sync/register`、実行のイベントでは `sync/exec-events` を指します。run の記録と grade の結果は exec の成果と組で生まれるため `develop` 側に残します。"``; cause=document\]: ``「register ブランチ」を文脈により `sync/register` または `sync/exec-events` と読み替えさせている。種類の表の「sync ブランチ」と混在し、130 行や 172 行では exec-events を含むかが分からない。総称は「sync ブランチ」とし、個別に指すときはブランチ名を書く必要がある。``
- F023 \[minor/vp-ops-agent-boundary; line=192; anchor=``"対話型オーケストレーターは `git push` を使わず、`specdojo guarded-push` で次のブランチだけを送ります。`main`・`release/*`・`exec/*`・sync ブランチ・タグ・他 project の作業ブランチは送りません。sync ブランチは `register branch-push` などの SpecDojo のコマンドが送ります。"``; cause=document\]: ``対話型オーケストレーターが送れるブランチだけを定め、送る前に `—dry-run` で範囲を示し、送信ごとに利用者の承認を得る条件も、その正本への参照もない。範囲内なら agent の判断だけで送れると読めるため、承認条件か specdojo:orchestrator-operation-guide への参照を加える必要がある。``

`cause` は原因の所在を示す。`kata:<kind>` の指摘も成果物側の修正が必要なため、この plan に載るすべての指摘を扱う。Kata の手入れは対応する maintenance の段で行う。

plan に展開された finding は、message と同じ viewpoint ID の判定根拠に照らして解消する。未解消、根拠不足、または判断不能の場合は、理由と次のアクションを result の `進め方と型の適用` セクションに記録する。grade result サイドカーは再評価時に更新されるため、本タスクでは直接編集しない。

参照してよい文書は、宣言された文書だけに限る。具体的には、対象成果物、本セクションの rulebook / 併せて適用する rulebook / recipe / sample、`対象成果物` セクションの `depends_on` 成果物、対象成果物の frontmatter の `based_on`、プロジェクトコンテキスト（`project_context`）、個票の `入力`、カタログの `brief` である。加えて、下記「実装エビデンスと未作成の依存」に列挙した実装の根拠を読み取り専用で参照する。`入力` と `brief` は値が無いときは載せない。これらに宣言されていない他のプロジェクト文書・実装や外部の情報を独自に探索・参照しない。磨き込みは宣言された資料とこの plan 自身の記述（フェーズ説明・完了の狙い）だけを根拠に行い、不足があっても未宣言の文書を追加で読んで補わない。それでも判断できない箇所は憶測で埋めず _TODO_ / _ASSUMPTION_ として論点を残す。

本タスクの実行に必要な fully-guided の参照方針は、このセクションで完結する。approach 全体の定義（他 approach との対比や review への適用）を確認したい場合のみ、参考として [[specdojo:ryu-guide]] を参照する。

### 実装エビデンスと未作成の依存

次の参照は成果物カタログの `evidence_refs` から展開した読み取り専用の実装の根拠である。`targets`、変更許可範囲、commit 対象には含めない。

なし（`evidence_refs` 未指定またはカタログなし）。

実装エビデンスは現在動作の事実、rulebook は書き方、`depends_on` と個票の `入力` は意図された仕様の根拠として使い分ける。食い違いは実装へ無条件に合わせず、承認根拠のある現在動作だけを反映し、未承認の乖離は意図された仕様を保持して result に記録する。実装から目的・業務判断・将来方針を推測しない。

`depends_on` の「未作成」は参照できる本文がまだないことを示す。未作成の依存だけを理由に異常終了せず、存在する資料で進める。内容を推測で埋めず、必要な箇所は _TODO_ / _ASSUMPTION_ として、不足する根拠と次のアクションを残す。

### 4.1. 必要な型が存在しない・内容が薄い場合

- `not-needed` ではない rulebook / recipe が存在しない、または基準として機能しないほど内容が薄い場合は、その事実と判断を result の `進め方と型の適用` セクションに記録する。
- 不足分は、存在する他の型と `depends_on` 成果物（いずれも plan 記載の文書）、および既存の対象成果物で補う。型の欠落を理由にレビュー観点を未達にしない。
- 章構成は既存の対象成果物を骨組みとし、判断に迷う場合は rulebook の構成を正とする。
- 型そのものの整備が必要と判断した場合でも、本タスクの範囲を超える整備は行わず、申し送りに残す。

### 4.2. 既存記述の扱い

- 対象成果物に既存の記述がある場合は、まず内容を確認し、既存記述を尊重する。既存記述の破棄や全面的な書き換えは原則として行わず、既存記述を基礎として不足分を加筆・補強する。
- 次のいずれかに該当する箇所は、既存記述であっても修正対象とする。修正はいずれも該当箇所に閉じた最小限にとどめる。
  - `depends_on` の最新の決定事項と明確に矛盾する箇所。
  - 手順1で確認した rulebook の必須要素が欠落している箇所、rulebook の禁止事項に抵触している箇所、および rulebook が定める章構成に適合していない箇所。
  - 同一成果物内で同じ内容が複数箇所に重複している箇所。
  - rulebook の必須要素にも「完了の狙い」に示された `done_criteria` にも寄与していない記述。
- 上記のいずれにも該当しない場合（完成度・整合性・読みやすさの向上など）は、それだけを理由に修正しない。既存記述が rulebook の許容範囲内（例: 複数の構成が認められている場合の一方の選択）であれば、他章との見た目の整合を理由に、より詳細な構成や長い記述へ書き換えない。
- rulebook 不適合の修正は、既存記述の内容を保持したまま rulebook の章構成へ移し替え、欠落した必須要素を補い、禁止事項に該当する記述形式を改める作業として行う。内容の全面書き換えはしない。移し替え先が定まらない既存記述は、下記の削除対象に該当しない限り削除せず、内容が最も近い章に残したうえで、その判断を result に記録する。
- 重複記述は、内容が最も適切な1箇所を正本と定めて統合し、他の箇所は要約または正本の章への参照に置き換える。統合で情報が失われる場合は、不足分を正本側に取り込んでから他方を整理する。
- rulebook の必須要素にも `done_criteria` にも寄与していない記述は削除する。削除は既存記述の尊重の例外であり、判断根拠を result に記録することで担保する。
- 既存記述が古いか判断できない場合、rulebook への不適合か意図的な逸脱か判断できない場合、および必須要素・`done_criteria` に寄与するか判断できない場合は、破棄せず _TODO_ / _ASSUMPTION_ で論点を残す。
- 加筆・修正・統合・削除の判断根拠を result の `進め方と型の適用` セクションに残す。削除・統合した記述については、対象箇所と根拠が後から追える粒度で記録する。

### 4.3. 根拠のない具体化の禁止

- ファイルパス・コマンド・設定値など、実装や設定の実態を示す具体的な記述を新たに書き加える場合は、本セクションの宣言された参照範囲（rulebook / 併せて適用する rulebook / recipe、`depends_on` 成果物、`based_on`、プロジェクトコンテキスト、個票の `入力`、カタログの `brief`）で裏付けが取れる場合に限る。sample は別文脈の完成例であり、対象成果物の具体的な記述の裏付けにしない。
- 既存記述が曖昧・不完全（ファイル名のみでパスが無い、値が未確定など）であっても、裏付けが無ければ推測で具体化しない。完成度を上げる目的だけで、もっともらしい値を断定的に書き加えない。
- 裏付けが無く判断できない箇所は、既存の曖昧な記述を残したまま _TODO_ / _ASSUMPTION_ として論点を残す。

### 4.4. 判断根拠の記録

参照した文書・参照しなかった文書と、その判断根拠を result に残す。記録先は次のとおり。

- 参照した rulebook / recipe / sample の使い分け、矛盾時に rulebook を正とした箇所、欠落・薄い型の扱い、既存記述の加筆・修正・統合・削除の根拠、具体化を見送った箇所とその理由: result の `進め方と型の適用` セクション。

## 5. 完了の狙い

この成果物が満たすべき狙い（成果物カタログの `done_criteria`）を、owner ロールの狙いと下流ロールの入力適合に分けて示す。「進め方」に従って型に沿って記述する中で、owner の狙いを作成目標として満たすことを目指す。下流ロールの項目は、その文書から各ロールが自分の責務の成果物を作成できるよう入力として最低限成立させる範囲にとどめ、各ロールの内容を成果物に作り込まない（一文書一責務）。下流ロールの適合性検証や観点別の自己レビュー・修正ループは行わず、多観点での検証は後続の独立した review task に委ねる。

- 種類ごとの記述標準が定める構成・責務・書き方に沿っていること
- 記述が今の実装・schema・ほかの正本と食い違わないこと
- 読み手が、目的の作業や判断を本文と参照先だけで終えられること
- 同じ説明を 2 か所に持たず、正本への参照にしていること

## 6. 完了手順

1. 「このフェーズで行うこと」と「進め方」に従って成果物を更新する。
2. 「完了の狙い」を満たしているかを確認し、不足があれば加筆・補強する（観点別の自己レビューや再確認ループは行わない）。
3. 共通規約に従って、必要な整形・静的検査を実行する。
4. result に実施内容・変更ファイル・進め方と型の適用を記入する。これはタスク完了に必須であり、_TODO_ を残したまま終了しない（詳細は共通規約を参照）。

## 7. 異常終了の条件

- 実行に必要なツール・パッケージの依存を解決できない、対象ファイルのパスが特定できない、または lint/test 未解消の場合は異常終了する（終了コード 1）。
- 未作成の `depends_on` と `evidence_refs` の欠落だけでは異常終了しない。未作成の依存の内容は推測せず _TODO_ / _ASSUMPTION_ と次のアクションを残す。
- 標準エラー出力に理由を出力する（例: `blocked: <reason>; need=<next action>; ref=<path>`）。
- agent 自身は claim / complete / reopen / block を記録せず、終了コードと標準エラー出力で runner に結果を返す。

`共通規約 sha256:a7b288b5a75f2bb8702f8246b5cd313922da027e8bcfa58046ff5a2881543fa6` `docs/ja/projects/prj-0001/execution/conventions/a7b288b5a75f2bb8702f8246b5cd313922da027e8bcfa58046ff5a2881543fa6.txt`
