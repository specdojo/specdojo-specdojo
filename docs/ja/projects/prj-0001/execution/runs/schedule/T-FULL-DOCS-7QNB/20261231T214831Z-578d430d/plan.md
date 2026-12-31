---
specdojo:
  id: prj-0001:xep-t-full-docs-7qnb-20261231t214831z-578d430d
  type: exec-plan
  rulebook: none
  task_id: T-FULL-DOCS-7QNB
  name: "採点の指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: ARC
  approach: fully-guided
  targets:
    - cli:docs/ja/product/040-system-design/sysd-critical-flows.md
---

# Edit Plan: T-FULL-DOCS-7QNB

## 1. このフェーズで行うこと

採点（grade）の指摘を直す。指摘の正本は execution/grade/results/ の対象文書の記録である。blocker と major はすべて直し、minor は同じ箇所を直すときや誤りが明らかなときに直す。指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、「判断が要る指摘」として申し送る。分量を増やして解かず、同じ内容は 1 か所にまとめるか正本を参照する。ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。確かめは許されたコマンドだけで行い、流せなかった自作の確認は validations に not_run で残さず、別の確かめ方に替えて結果を書く。型（rulebook・recipe・sample・template）が今回の題材に合わない・不足する・食い違うと気づいたら、型は変えずに、result の「申し送り」に「型の気づき」として、文書の ID、箇所、何が困ったか、直し方の案を書く。無ければ「型の気づき: なし」と書く。

## 2. 対象成果物

- `name`: システム設計（重要フロー）
- `depends_on`:
  - [[sysd-index]]
  - [[cdfd-overview]]
  - [[cdfd-uc-register]]
  - [[cdfd-uc-schedule]]
- `based_on`（対象成果物の frontmatter）: [[sysd-index]]
- 個票の `入力`: なし
- `overview`: 事故や仕様誤解の原因になりやすい重要フローのみを可視化する（最大5フロー）
- `path`: `cli:docs/ja/product/040-system-design/sysd-critical-flows.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-FULL-DOCS-7QNB/20261231T214831Z-578d430d/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. owner ロールとしての記述ポイント

frontmatter の `owner` に記載された role の視点で成果物を記述する。owner ロールの責務と、そのロールが重視するレビュー観点は次のとおり。

- owner role: **ARC（Architect）**
- 責務: rulebook、recipe、sample、template、成果物カタログの構造整合と技術制約を整理する。

このロールが重視するレビュー観点:

- 文書構造・配置・命名: frontmatter、ID、ファイル名、配置、見出し、リンクがプロジェクトの文書体系と整合しているか。
- 成果物間整合: 成果物について、成果物カタログ、Schedule、RACI、組織定義、メンバー定義、生成物と矛盾していないか。不整合の finding は突き合わせ先の文書 ID またはパスと、双方の相反する記述を特定する。rulebook、recipe、sample、template の内部・相互・適用先との整合は vp-qe-kata-conformance で判定し、この観点では扱わない。
- 技術前提・制約の明確性: 技術的な前提、制約、外部依存、構成判断が必要な範囲で明示されているか。
- 冗長性・簡潔性: 各節が固有の判断または手順に寄与し、同じ主張の繰り返し、表と本文の二重の説明、図をなぞる文、目的に要らない背景、正本の再掲がないか。共通の正本（ドキュメントメタ情報標準など）にある運用の記述（役割・status と承認・改訂と廃止・文書の品質の検査など）の再掲と、同じ判断を複数の章で言い直すことは冗長として扱う。判断に要る背景・制約・例外・完了条件が残されていれば下限を満たしているとする。長さだけでは減点しない。削る・まとめる・参照に置き換えることで判断情報を失わない箇所を具体的に特定できる場合は minor とし、その量が多い場合（同じ判断を 3 か所以上で言い直す、正本の再掲が章の大半を占めるなど、削れる量が本文の約 2 割以上）は major とする。grade plan に大きさの指標の上限超過が示された文書では、削れる箇所を行番号つきの finding で示す。上限を超えても、超えた分が判断に要る背景・制約・例外・完了条件で削れる箇所がなければ finding を付けない（指標の finding は note に下がり減点しない）。
- 文書責務の単一性: 文書の中心主題と責務境界が一つに定まり、各章がその責務に直接寄与しているか。独立して参照・更新できる主題が複数あり、対象読者・利用時点が異なる、または別々の sample・recipe・template に対応する場合は分割を検討する。分量や対応する型の数だけでは不備としない。同一主張の反復や正本の過剰な再掲は vp-arc-conciseness で判定し、この観点では扱わない。

## 4. 進め方

fully-guided は既存成果物の磨き込み専用である。雛形からの下書きや、調査して新しい値を選ぶ作業は draft で行う。対象成果物が未作成、または文脈だけの状態なら、下書きが必要なことを result に記録し、draft へ申し送る。

成果物内に `_CONTEXT_:` が残っている場合は、その指示を本文へ反映・削除せず、元の指示、未反映の箇所、必要な下書きを論点として result の `進め方と型の適用` セクションに残し、draft へ申し送る。executor / reporter pipeline では報告の `handoff` に記載し、reporter と runner が result へ転記する。

対象成果物に必要と宣言された rulebook / recipe / sample は、指定されたファイルを実際に読み込んだうえで、次の役割に沿って参照する。読み込まずに記憶や推測で代替しない。

参照ファイル（成果物カタログの rulebook ID と rulebook frontmatter から解決。`_MISSING_` は `undecided`、`not-needed`、未整備、または `kind: generated` による非適用を表す。fully-guided では通常 `not-needed` の項目だけが該当する）:

- rulebook: `cli:docs/ja/specdojo/rulebooks/sysd-critical-flows-rulebook.md`
- 併せて適用する rulebook（記法など）: _MISSING_
- recipe: `cli:docs/ja/specdojo/recipes/sysd-critical-flows-recipe.md`
- sample: `cli:docs/ja/specdojo/samples/sysd-critical-flows-sample.md`

1. rulebook: `_MISSING_` でなければ指定された rulebook を読み込み、成果物が必須要素をすべて満たし、禁止事項に抵触していないかを構造面の基準として確認する。
2. 併せて適用する rulebook: `_MISSING_` でない場合は各ファイルを読み込み、記法など主 rulebook が委譲したルールに従う。主 rulebook と矛盾する場合は主 rulebook を正とする。
3. recipe: `_MISSING_` でなければ指定された recipe を読み込み、示された問い・観点・深掘り手順に沿って内容を組み立てる。
4. sample: `_MISSING_` でなければ指定された sample を読み込み、rulebook の要求を満たす完成例の形式（章・表・記述の粒度）を確認する。sample は形式の参照に限って使い、sample の業務内容・固有名詞・値を対象成果物へ転記しない。

磨き込みでは template は読み込まない。粒度・文体・表現・章構成は、既存の対象成果物を基準としてそろえる。sample は既存の対象成果物に該当する記述が無い箇所や、rulebook の要求を形式に落とす方法が判断できない箇所の参考に限る。既存の対象成果物と sample の形式が異なる場合は、rulebook の許容範囲内である限り既存の対象成果物を優先する。書き方が複数の文書間で矛盾する場合は rulebook を正とする。

### grade result から展開された finding

- F001 \[minor/vp-po-decision-readiness; line=233; anchor=`"| scf-001 | [[specdojo:git-branching-standard\\|Gitブランチ標準]]、hosting の保護設定（CF-U02）          | [[specdojo:command-reference\\|コマンド参照]]、個票承認節、PR review条件。旧承認を使った昇格可否を確認                                                          | [[specdojo:register-operation-guide\\|登録簿運用]]、CF-U02   |"`; cause=document\]: `CF-U05 は全フロー対象の未決事項ですが、「正本と変更影響」の表では scf-001 と scf-003 の導線に CF-U05 がなく、PO がこの2フローを運用面の留保なしと読んで承認し得ます。`
- F002 \[minor/vp-pm-plan-feasibility; line=265; anchor=`"| ID / 対象             | 未充足事項・依存とScheduleへの影響                                                                                                                                                                                                                                           | 完了条件・判断時期・登録先                                                                                                                                  |"`; cause=document\]: `未決事項の表に担当 Role code と作業単位・依存順がなく、CF-U01〜05 の解消作業を順序付けて計画できません。`
- F003 \[minor/vp-pm-control-reporting; line=263; anchor=`"CF-U は本書内の追跡 ID である。CF-U02〜04 は留保とする。受入条件と証跡の対応表は [[prj-0001:pjr-y2x4-sysd-critical-flows-conformance|PJR-Y2X4]] にある（完了済み）。残る未充足事項は下表で管理し、対応を始めるときに PM が新しい項目を起票する。昇格・運用開始の前に、対象フローの受入条件（AC）と検証（V）の証跡、下表の完了条件を照合し、残す留保の範囲と影響を明示する。"`; cause=document\]: `「管理記録への引渡し」は上限・通知の未確定を risk として記録すると定めますが、この節は「対応を始めるときに PM が新しい項目を起票する」とし、参照先の PJR-Y2X4 も完了済みです。留保中の CF-U02〜04 を登録簿でいつから追うかが定まらず、未決のまま漏れる恐れがあるため、起票の時期を一方へそろえる必要があります。`
- F004 \[minor/vp-arc-cross-document-consistency; line=270; anchor=``"| CF-U05 / 全フロー     | 留保とする（運用方針・手順の整備まで）。定量閾値・通知・応答期限、未作成 `opr-incident-response`／`opd-index`／`opr-index` の扱い。運用開始の前提が未充足                                                                                                                    | 実在OPRへ接続し復旧・再開条件を確認、または代替と限界を人間が承認。運用開始前に risk として [[prj-0001:pm-risk-register\\|リスク登録簿]] へ、採否は decision |"``; cause=document\]: ``CF-U05 は `opd-index` を「未作成」としますが、`docs/ja/product/090-operations/opd-index.md` は `status: draft` で実在し、監視の閾値・通知先・応答期限を未決事項として扱っています。未作成ではなく「draft で主要項目が未決」と改め、参照先を示す必要があります。``
- F005 \[minor/vp-arc-conciseness; line=269; anchor=`"| CF-U04 / scf-002〜005 | V-02〜05のsuite所在のみ確認。原子的更新・grade分離を含む網羅性／実行結果は未確認。検証作業が受入に先行。scf-003 の途中失敗の部分適用は、始める前の状態へ戻す動きとテストを足して解消した（[[prj-0001:pjr-c1gb-renumber-partial-write\\|PJR-C1GB]]）。AC-03 の受入の判断は残る | AC-02〜05とgrade分離の証跡を、受入前に対応付ける。依存は PM が計画。証跡で足りるかは ARC と PO が受入前に判断する                                           |"`; cause=document\]: `CF-U04 の行にある scf-003 の部分適用を解消した経緯は、もう未充足事項ではなく、現在の動作は scf-003 の「失敗・再開」と V-03 に書かれています。経緯を削り「AC-03 の受入の判断は残る」だけを残しても、判断情報は失われません。`
- F006 \[minor/vp-arc-conciseness; line=1; anchor=`"# SpecDojo システム設計重要フロー"`; cause=document\]: `大きさの指標: 本文が宣言された sample（specdojo:sysd-critical-flows-sample）の 1.54 倍（11,490 字、sample は 7,484 字）で、上限（minor 1.5 倍・major 2.5 倍）を超えています。正本の再掲や同じ判断の言い直しを削る・まとめる・参照に置き換えてください。`
- F007 \[major/vp-arc-conciseness; line=1; anchor=`"# SpecDojo システム設計重要フロー"`; cause=document\]: `大きさの指標: 文書の運用・検証の章が本文の 33%（3,767 字）を占め、上限（minor 20%・major 30%）を超えています。共通の正本（ドキュメントメタ情報標準など）にある運用の記述の再掲と、文書の品質の検査を業務の検証に入れた記述を、正本への参照に置き換えてください。`
- F008 \[minor/vp-dev-implementation-readiness; line=245; anchor=``"| provider 枠          | `providers.<provider>.max_concurrency`                                                               | `.specdojo/exec-defaults.yaml`、`src/exec/agent-config.ts`                |"``; cause=document\]: ``設定の正本 `.specdojo/exec-defaults.yaml` はプロジェクトのリポジトリにあり、`src/` やテストは CLI のリポジトリにありますが、本文はどちらのルートかを区別しないため、実装者が設定を見つけ損ねます。``
- F009 \[minor/vp-dev-implementation-readiness; line=202; anchor=``"全フローの設計上の必須記録は `flow_id`、対象 ID、actor、timestamp、result。分散 trace の採用は未確認であり、以下の相関キーを使って人間・外部 CLI・保存記録を照合する。外部 hosting／provider へ内部 trace を伝搬できるとは仮定しない。"``; cause=document\]: ``全フローの必須記録に `flow_id` を挙げますが、`src/exec` 配下にも `docs/specdojo/schemas/v1` にも `flow_id` の項目が見当たりません。未実装であることも記録先も本文と未決事項に示されていないため、実装者は追加が必要なのか既存の task ID などで代替するのかを判断できません。``
- F010 \[minor/vp-dev-change-impact; line=236; anchor=``"| scf-004 | `src/exec/run/run.ts`、`src/exec/run/lock.ts`、`.specdojo/exec-defaults.yaml`               | `docs/specdojo/schemas/v1/pipeline-state.schema.yaml`、実行状態・Ready、grade結果と分離試行状態、exec CLI。既存eventから再計算可能なこと                       | [[specdojo:exec-operation-guide\\|実行運用]]、CF-U03／04／05 |"``; cause=document\]: `scf-004 の実装入口に変更範囲の予約（src/exec/run/change-scope.ts など）と claim 判定・provider 枠（src/exec/events.ts、slot-lock.ts）がなく、排他を変えるときの影響先を辿れません。`
- F011 \[minor/vp-dev-testability; line=253; anchor=`"| 検証ID / フロー / 受入条件 | 実在する確認先・実行方法                                                                                                           | 対象条件と期待結果                                                                                              |"`; cause=document\]: `検証の表に確認状況・不足の解消先の欄がなく、V-01〜05 の各検証が未実施か、どの CF-U で追うかを行ごとに判別できません。`
- F012 \[minor/vp-dev-testability; line=258; anchor=``"| V-04 / scf-004 / AC-04     | `npm run test:unit -- tests/src/exec/run/worker-pool.test.ts tests/src/exec/run/lock.test.ts tests/src/exec/slot-lock.test.ts`     | 同一taskへの競合claim、全体／provider枠の境界、統合失敗を投入し、重複なし・枠超過なし・直列統合・停止範囲を確認 |"``; cause=document\]: `V-04 の実行対象と期待結果に変更範囲の予約と排他の確認がなく、scf-004 の当該規則を変更した後に流すテストが分かりません。`
- F013 \[minor/vp-dev-testability; line=256; anchor=``"| V-02 / scf-002 / AC-02     | `npm run test:integration -- tests/src/exec/worktree.integration.test.ts tests/src/exec/worktree-ops.integration.test.ts`          | 正常統合後だけcomplete。検証不合格・競合時は未統合commitとworktreeを保持し、resumeで同じ試行を継続              |"``; cause=document\]: `競合後の再開、同時 claim、同時再開を確かめる追加済みの統合テスト（register-resume-merge-conflict、concurrent-claims）が V-02・V-04・V-05 の実行方法になく、記載のコマンドだけでは受入条件の当該部分を確認できません。`
- F014 \[minor/vp-qe-omissions-consistency; line=253; anchor=`"| 検証ID / フロー / 受入条件 | 実在する確認先・実行方法                                                                                                           | 対象条件と期待結果                                                                                              |"`; cause=document\]: `検証の表は template にある「確認状況・不足の解消先」の列がなく、所在・網羅性・実行結果を検証ごとに区別できません。`
- F015 \[minor/vp-qe-omissions-consistency; line=265; anchor=`"| ID / 対象             | 未充足事項・依存とScheduleへの影響                                                                                                                                                                                                                                           | 完了条件・判断時期・登録先                                                                                                                                  |"`; cause=document\]: `未決事項の表に「受入や運用への影響」「当面の扱い」の列がなく、CF-U04 などは未解消の間の扱いが明示されていないため、rulebook が求める項目を行ごとに確認できません。`
- F016 \[minor/vp-qe-omissions-consistency; line=162; anchor=`"- **受入 AC-04**: PM／DEV が重複 claim の拒否、枠内実行、統合の直列化、終了後の依存再計算を確認できる。停止条件では新規投入が増えない。"`; cause=document\]: `AC-04 は重複 claim・枠・直列統合・依存再計算だけを扱い、同じフローの変更範囲の排他（重なる項目の順番待ちと未統合時の後続停止）の受入条件がありません。`
- F017 \[minor/vp-qe-omissions-consistency; line=249; anchor=`"### 5.2. 検証への引渡し"`; cause=document\]: `「検証への引渡し」が rulebook の求める契約一覧（cbt-contracts）の内部の契約と外部の契約の区分に合わせておらず、hosting や provider との境界の検証と内部の検証を区分で辿れません。`
- F018 \[minor/vp-ux-language-consistency; line=225; anchor=`"## 5. 関連ドキュメント導線（SDI/テスト/運用/DEC）"`; cause=document\]: `章見出しの略語 SDI と DEC は本文で定義されず対応する節もないため、読者が指す対象を判断できません。`
- F019 \[minor/vp-ux-language-consistency; line=18; anchor=`"| scf-002 | task worktreeの分離・統合・保持 | 変更競合・部分統合・変更消失  | task owner、設計確認 ARC、復旧 OPS、計画 PM | 完了表示と成果物が食い違い、引継ぎや再作業が増える   | 統合後の完了と失敗時保持を保証する。通常編集と異なり複数の保存境界を持つ |"`; cause=document\]: `「利用者・運用者（Role code）」の列に Role code でない「task owner」が混在し、どの役割が成果の確認を担うかを特定できません。`

`cause` は原因の所在を示す。`kata:<kind>` の指摘も成果物側の修正が必要なため、この plan に載るすべての指摘を扱う。Kata の手入れは対応する maintenance の段で行う。

plan に展開された finding は、message と同じ viewpoint ID の判定根拠に照らして解消する。未解消、根拠不足、または判断不能の場合は、理由と次のアクションを result の `進め方と型の適用` セクションに記録する。grade result サイドカーは再評価時に更新されるため、本タスクでは直接編集しない。

参照してよい文書は、宣言された文書だけに限る。具体的には、対象成果物、本セクションの rulebook / 併せて適用する rulebook / recipe / sample、`対象成果物` セクションの `depends_on` 成果物、対象成果物の frontmatter の `based_on`、プロジェクトコンテキスト（`project_context`）、個票の `入力`、カタログの `brief` である。加えて、下記「実装エビデンスと未作成の依存」に列挙した実装の根拠を読み取り専用で参照する。`入力` と `brief` は値が無いときは載せない。これらに宣言されていない他のプロジェクト文書・実装や外部の情報を独自に探索・参照しない。磨き込みは宣言された資料とこの plan 自身の記述（フェーズ説明・完了の狙い）だけを根拠に行い、不足があっても未宣言の文書を追加で読んで補わない。それでも判断できない箇所は憶測で埋めず _TODO_ / _ASSUMPTION_ として論点を残す。

本タスクの実行に必要な fully-guided の参照方針は、このセクションで完結する。確認したい場合のみ参考として、approach 全体の定義（他 approach との対比）は [[specdojo:approach-reference]]、review への適用は [[specdojo:ryu-guide]] を参照する。

### 実装エビデンスと未作成の依存

次の参照は成果物カタログの `evidence_refs` から展開した読み取り専用の実装の根拠である。`targets`、変更許可範囲、commit 対象には含めない。

- `cli:src/exec/run/shared.ts`（implementation）: agent 並列処理・利用制限後の延期再開を含む exec run の流れ
- `cli:src/exec/worktree.ts`（implementation）: worktree の作成と統合の流れ
- `cli:src/register/register.ts`（implementation）: register の遷移と ID 衝突の復旧の流れ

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

owner として達成する狙い:

- フローの境界・永続化点・再実行性・失敗時挙動が定義されていること

下流ロールの入力適合（最低ライン。各ロールの内容は作り込まず、入力として成立させる）:

- [BA] 重要フローの選定理由と業務影響が確認できること
- [PO] 重要フローの内容を承認できること
- [QE] 重要フローのテストシナリオ設計に活用できること
- [DEV] フロー実装の共通理解として参照できること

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

`共通規約 sha256:e3bc58d86de8179ab115965f844b628c2076d4fb7bb0085f15137f779386e01b` `docs/ja/projects/prj-0001/execution/conventions/e3bc58d86de8179ab115965f844b628c2076d4fb7bb0085f15137f779386e01b.txt`
