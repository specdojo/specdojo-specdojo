---
specdojo:
  id: prj-0001:xep-t-full-docs-4ft7-20270101t060902z-c4270b42
  type: exec-plan
  rulebook: none
  task_id: T-FULL-DOCS-4FT7
  name: "採点し直した指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: ARC
  approach: fully-guided
  targets:
    - cli:docs/ja/product/040-system-design/sysd-critical-flows.md
---

# Edit Plan: T-FULL-DOCS-4FT7

## 1. このフェーズで行うこと

1 度直した後の採点（grade）で残った指摘を直す。「未作成」と書いた文書が今はあるかを確かめ、あれば参照と範囲の説明を今の中身に合わせる。人が決めるまで外せない _TODO_ と _ASSUMPTION_ の印は残し、それだけが残る指摘は直さない。指摘の正本は execution/grade/results/ の対象文書の記録である。blocker と major はすべて直し、minor は同じ箇所を直すときや誤りが明らかなときに直す。指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、「判断が要る指摘」として申し送る。分量を増やして解かず、同じ内容は 1 か所にまとめるか正本を参照する。ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。確かめは許されたコマンドだけで行い、流せなかった自作の確認は validations に not_run で残さず、別の確かめ方に替えて結果を書く。型（rulebook・recipe・sample・template）が今回の題材に合わない・不足する・食い違うと気づいたら、型は変えずに、result の「申し送り」に「型の気づき」として、文書の ID、箇所、何が困ったか、直し方の案を書く。無ければ「型の気づき: なし」と書く。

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
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-FULL-DOCS-4FT7/20270101T060902Z-c4270b42/result.md`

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

- F001 \[minor/vp-po-decision-readiness; line=260; anchor=`"| CF-U03 / scf-004／005 | 枠・retry の適用値の妥当性と claim 排他の境界が未確認                                                                                                                                                   | 並列・自動再開の受入を保留                                 | OPS が有効値を整理、ARC が境界確認 → PM が検証依存を計画                                         | 自動運転前に有効値と手順をそろえ運用条件を判断。変更は change-request                                                         |"`; cause=document\]: ``scf-005 の未決事項に、quota でも provider が再開時刻を示すと現在の実装は自動再開の対象にする、という既知の差がありません。`opd-incident-response` は実装と方針のどちらを改めるかを PO の判断待ちとしているため、CF-U03 などに論点・影響・当面の扱いを足さないと、PO は「quota は自動再開しない」が満たされていると読んで承認し得ます。``
- F002 \[minor/vp-pm-control-reporting; line=259; anchor=`"| CF-U02 / scf-001      | hosting の保護・承認・証跡転記の実効性未確認                                                                                                                                                            | 昇格受入を保留                                             | PM が証跡整理 → PO が V-01 を確認                                                                | 昇格前に最新SHA・職務分離・検査・個票証跡を照合                                                                               |"`; cause=document\]: `列見出しは「完了条件・判断時期・登録先」ですが、CF-U02 と CF-U04 には登録先と記録種別（issue・risk・decision など）がありません。PM が起票するときの種別と、受入判断の結論の残し先が決まらないため、CF-U03／05 と同じ粒度で補う必要があります。`
- F003 \[minor/vp-arc-cross-document-consistency; line=262; anchor=``"| CF-U05 / 全フロー     | 閾値・通知・応答期限、`flow_id` の保存先・既存IDとの対応が未確定。`opd-index` は draft で主要項目が未決（`docs/ja/product/090-operations/opd-index.md`）。`opr-incident-response`／`opr-index` は未作成 | 運用方針・手順の整備まで留保。無通知で運用可能とは扱わない | OPS／ARC が復旧・再開条件と記録方式を整理 → PM が影響整理 → PO が採否判断。受入証跡は CF-U02〜04 | 運用開始前に実在OPRへ接続、または代替と限界を人間が承認。risk は [[prj-0001:pm-risk-register\\|リスク登録簿]]、採否は decision |"``; cause=document\]: ``CF-U05 は `opr-incident-response` と `opr-index` を「未作成」としますが、`docs/ja/product/090-operations/opr-incident-response.md` と `docs/ja/product/090-operations/opr-index.md` は `status: draft` で実在し、利用制限からの復旧・再開・破棄の手順を定めています。「draft で連絡先・期限などが未決」と改め、完了条件の「実在OPRへ接続」も、残る条件に絞る必要があります。``
- F004 \[minor/vp-arc-cross-document-consistency; line=197; anchor=`"- **失敗・再開**: retry 枯渇で runner が block を記録する。quota exhausted・再開時刻不明は自動再開しない。最新 event が対象 block のままで、一つの再開処理が確保した場合だけ保持環境で継続する。再制限は新しい block 情報へ接続する。"`; cause=document\]: ``本文は「quota exhausted・再開時刻不明は自動再開しない」としますが、`opr-incident-response` と `opd-incident-response` は、quota でも再開時刻が示されれば現在の実装では自動再開の対象になると記し、`src/exec/limit.ts` もそう動きます。設計要求と現状の差であることを示し、運用側の暫定措置へつなぐ必要があります。``
- F005 \[minor/vp-arc-conciseness; line=161; anchor=`"- **変更範囲の排他**: register の並列・合流実行と schedule の自動選択は、worktree 作成前に範囲の照合と予約を原子的に行い、重なる項目は先行項目の統合後に準備する。agent 終了だけでは予約を解放せず、未統合の失敗では後続を停止する。範囲の推定・取り消し・回収・待機記録の規則は [[specdojo:exec-operation-guide|exec運用ガイド]] の「変更範囲が重なる項目の順番待ち」を正本とする。"`; cause=document\]: `「agent 終了だけで予約を解放しない」「未統合の失敗では後続を停止する」は、正本とする exec運用ガイドの規則の再掲で、AC-04 と V-04 でも繰り返しています。この項は重要な境界（準備前の原子的な予約と、統合による解放）と正本への参照に絞り、判定条件は AC-04 に一本化して V-04 からは AC-04 を指せば、判断情報を失わずに短くできます。`
- F006 \[minor/vp-arc-conciseness; line=1; anchor=`"# SpecDojo システム設計重要フロー"`; cause=document\]: `大きさの指標: 本文が宣言された sample（specdojo:sysd-critical-flows-sample）の 1.57 倍（11,720 字、sample は 7,484 字）で、上限（minor 1.5 倍・major 2.5 倍）を超えています。正本の再掲や同じ判断の言い直しを削る・まとめる・参照に置き換えてください。`
- F007 \[major/vp-arc-conciseness; line=1; anchor=`"# SpecDojo システム設計重要フロー"`; cause=document\]: `大きさの指標: 文書の運用・検証の章が本文の 32%（3,789 字）を占め、上限（minor 20%・major 30%）を超えています。共通の正本（ドキュメントメタ情報標準など）にある運用の記述の再掲と、文書の品質の検査を業務の検証に入れた記述を、正本への参照に置き換えてください。`
- F008 \[minor/vp-dev-testability; line=250; anchor=``"| V-04 / scf-004 / AC-04     | 内部排他・統合          | `npm run test:unit -- tests/src/exec/run/worker-pool.test.ts tests/src/exec/run/lock.test.ts tests/src/exec/slot-lock.test.ts`、`npm run test:integration -- concurrent-claims`     | 競合claim・枠境界・統合失敗で重複・枠超過なし、直列統合と依存再計算。範囲重複は統合まで待機し、agent終了で予約解放せず、未統合失敗で後続停止 | 既存suiteは所在のみ確認、追加 ID は採点記録による。範囲予約のテスト所在・全体の網羅性・結果未確認：CF-U04、適用値：CF-U03 |"``; cause=document\]: ``V-04 は範囲重複の待機を期待結果に挙げながら、実行方法にそのテストがなく「テスト所在」を未確認としています。`tests/src/exec/run/change-scope.integration.test.ts` と `tests/src/exec/run/change-scope.test.ts` が実在し `cbt-contracts` にも載っているため、コマンドへ足さないと記載どおりに流しても該当条件を確かめられません。``
- F009 \[minor/vp-dev-testability; line=248; anchor=``"| V-02 / scf-002 / AC-02     | 内部保存・統合          | `npm run test:integration -- tests/src/exec/worktree.integration.test.ts tests/src/exec/worktree-ops.integration.test.ts register-resume-merge-conflict`                            | 正常統合後だけcomplete。検証不合格・競合時は保持し、競合解消後のresumeで同じ試行を継続                                                       | 既存2suiteは所在のみ確認、追加テスト ID は採点記録による。網羅性・結果未確認：CF-U04                                      |"``; cause=document\]: ``「追加テスト ID は採点記録による」は採点記録の所在を示さず、読者が根拠を辿れません。`tests/src/exec/register-resume-merge-conflict.integration.test.ts` は実在するため、ほかの suite と同じくパスで示し、所在を確認済みとする必要があります。V-04・V-05 の `concurrent-claims` も同様です。``
- F010 \[minor/vp-qe-verifiability; line=251; anchor=``"| V-05 / scf-005 / AC-05     | 外部 provider／内部再開 | `npm run test:unit -- tests/src/exec/limit.test.ts tests/src/exec/run/pinned-rate-limit.test.ts tests/src/exec/run/resume.test.ts`、`npm run test:integration -- concurrent-claims` | 予算内外・時刻有無・quota・同時再開で有限retry、根拠付き延期、単一再開・保持継続                                                             | 所在・網羅性・結果の区別は V-04 と同じ。外部CLIとの実照合も未確認：CF-U04、適用値：CF-U03                                 |"``; cause=document\]: ``V-05 の「quota」は、provider が明示の再開時刻を示した場合と示さない場合を分けていません。AC-05 は quota を一律に自動解除しないと読めますが、`src/exec/limit.ts` は時刻が読めれば自動再開の対象にするため、suite が終了コード0でも AC-05 の pass／fail を決められません。2つの場合の期待結果を分けて書く必要があります。``
- F011 \[minor/vp-qe-omissions-consistency; line=243; anchor=``"コマンドは CLI のリポジトリルートで実行する。終了コード0と期待結果の両方で pass、ケース欠落・重複処理・保持消失・先行完了は fail とする。_TODO_: 内部／外部の区分と `cbt-contracts` の契約 ID との照合は CF-U04。"``; cause=document\]: `` `cbt-contracts` は draft で実在しますが、V-01〜05 との対応は _TODO_ のままです。同書は契約を ID ではなく名前と「自分か相手か」で並べるため、「契約 ID との照合」もそのままでは実施できません。「同じ対象の着手」「変更範囲の予約」「統合の失敗の扱い」などの契約名と区分で対応付ける必要があります。 ``
- F012 \[minor/vp-ops-operability; line=234; anchor=``"| scf-005 | `src/exec/limit.ts`、`.specdojo/exec-defaults.yaml`、[[sysd-agent-settings\\|agent共通設計]]                                                                  | `docs/specdojo/schemas/v1/exec-evidence.schema.yaml`、block／unblock記録、[[ifx-cmd-ai-provider-cli\\|外部CLI契約]]。時刻根拠欠落時の旧記録も自動再開しないこと    | [[specdojo:exec-operation-guide\\|実行運用]]、CF-U03／05       |"``; cause=document\]: ``scf-005 の運用導線は実行運用ガイドだけで、利用制限からの復旧・block 解除・停止の操作を役割と完了条件つきで定める `opr-incident-response`（draft）に到達できません。停止時に OPS が使う手順なので、draft で未決を含むと添えて導線に加える必要があります。scf-002・004 の行も同様です。``
- F013 \[major/vp-qe-config-validity; line=204; anchor=``"全フローの設計上の必須記録は `flow_id`、対象 ID、actor、timestamp、result。_TODO_: `flow_id` の保存先・実装適合と既存 ID による代替の可否は CF-U05 で判断する。分散 trace の採用も未確認のため、以下のキーで照合し、外部への trace 伝搬は仮定しない。"``; cause=document\]: `未解決の _TODO_ / _ASSUMPTION_ が残っています。`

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
