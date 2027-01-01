---
specdojo:
  id: prj-0001:xep-t-full-docs-b6bv-20261231t200719z-6b9804a9
  type: exec-plan
  rulebook: none
  task_id: T-FULL-DOCS-B6BV
  name: "採点の指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: BA
  approach: fully-guided
  targets:
    - cli:docs/ja/product/010-business-specs/020-data-model/bdd-exec-event.yaml
---

# Edit Plan: T-FULL-DOCS-B6BV

## 1. このフェーズで行うこと

採点（grade）の指摘を直す。指摘の正本は execution/grade/results/ の対象文書の記録である。blocker と major はすべて直し、minor は同じ箇所を直すときや誤りが明らかなときに直す。指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、「判断が要る指摘」として申し送る。分量を増やして解かず、同じ内容は 1 か所にまとめるか正本を参照する。ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。確かめは許されたコマンドだけで行い、流せなかった自作の確認は validations に not_run で残さず、別の確かめ方に替えて結果を書く。型（rulebook・recipe・sample・template）が今回の題材に合わない・不足する・食い違うと気づいたら、型は変えずに、result の「申し送り」に「型の気づき」として、文書の ID、箇所、何が困ったか、直し方の案を書く。無ければ「型の気づき: なし」と書く。

## 2. 対象成果物

- `name`: 業務データ辞書（実行イベント）
- `depends_on`:  -
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: 実行イベント（claim / complete / block / note 等）のエンティティ・属性を定義する
- `path`: `cli:docs/ja/product/010-business-specs/020-data-model/bdd-exec-event.yaml`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-FULL-DOCS-B6BV/20261231T200719Z-6b9804a9/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. owner ロールとしての記述ポイント

frontmatter の `owner` に記載された role の視点で成果物を記述する。owner ロールの責務と、そのロールが重視するレビュー観点は次のとおり。

- owner role: **BA（Business Analyst）**
- 責務: 仕様を書く人と読む人の利用者視点から、文書体系への要求、利用場面、受入条件を整理する。

このロールが重視するレビュー観点:

- 要件・受入条件の充足: 要件、受入条件、対象範囲、対象外が利用者視点で確認できる粒度になっているか。
- 関係者・利用場面の明確性: 関係者、利用場面、合意対象が読み取れるか。文書を確かめる・承認する役割の割り当ては本文に求めない。

## 4. 進め方

fully-guided は既存成果物の磨き込み専用である。雛形からの下書きや、調査して新しい値を選ぶ作業は draft で行う。対象成果物が未作成、または文脈だけの状態なら、下書きが必要なことを result に記録し、draft へ申し送る。

成果物内に `_CONTEXT_:` が残っている場合は、その指示を本文へ反映・削除せず、元の指示、未反映の箇所、必要な下書きを論点として result の `進め方と型の適用` セクションに残し、draft へ申し送る。executor / reporter pipeline では報告の `handoff` に記載し、reporter と runner が result へ転記する。

対象成果物に必要と宣言された rulebook / recipe / sample は、指定されたファイルを実際に読み込んだうえで、次の役割に沿って参照する。読み込まずに記憶や推測で代替しない。

参照ファイル（成果物カタログの rulebook ID と rulebook frontmatter から解決。`_MISSING_` は `undecided`、`not-needed`、未整備、または `kind: generated` による非適用を表す。fully-guided では通常 `not-needed` の項目だけが該当する）:

- rulebook: `cli:docs/ja/specdojo/rulebooks/bdd-rulebook.md`
- 併せて適用する rulebook（記法など）: _MISSING_
- recipe: `_MISSING_`
- sample: `cli:docs/ja/specdojo/samples/bdd-sample.yaml`

1. rulebook: `_MISSING_` でなければ指定された rulebook を読み込み、成果物が必須要素をすべて満たし、禁止事項に抵触していないかを構造面の基準として確認する。
2. 併せて適用する rulebook: `_MISSING_` でない場合は各ファイルを読み込み、記法など主 rulebook が委譲したルールに従う。主 rulebook と矛盾する場合は主 rulebook を正とする。
3. recipe: `_MISSING_` でなければ指定された recipe を読み込み、示された問い・観点・深掘り手順に沿って内容を組み立てる。
4. sample: `_MISSING_` でなければ指定された sample を読み込み、rulebook の要求を満たす完成例の形式（章・表・記述の粒度）を確認する。sample は形式の参照に限って使い、sample の業務内容・固有名詞・値を対象成果物へ転記しない。

磨き込みでは template は読み込まない。粒度・文体・表現・章構成は、既存の対象成果物を基準としてそろえる。sample は既存の対象成果物に該当する記述が無い箇所や、rulebook の要求を形式に落とす方法が判断できない箇所の参考に限る。既存の対象成果物と sample の形式が異なる場合は、rulebook の許容範囲内である限り既存の対象成果物を優先する。書き方が複数の文書間で矛盾する場合は rulebook を正とする。

### grade result から展開された finding

- F001 \[minor/vp-ba-requirements-completeness; line=76; anchor=`"description: result などの関連する記録への名前付き参照。最後の event の参照が実行状態に引き継がれる。"`; cause=document\]: ``「最後の event の参照」が引き継がれると読めるが、実際に引き継がれるのは `refs` を持つ最後の event の参照なので、属性の業務定義を正確にする必要がある。``
- F002 \[major/vp-arc-cross-document-consistency; line=20; anchor=``"JSON Schema はなく、TypeScript 型を正本とする。根拠: 型 `src/exec/types.ts`（`ExecEventV1`・`ExecEventType`）、形の検査・追記・状態の再構成 `src/exec/events.ts`、保存先 `src/exec/project.ts`。"``; cause=document\]: ``本書は「JSON Schema はなく、TypeScript 型を正本とする」とするが、`docs/specdojo/schemas/v1/exec-event.schema.yaml`（SpecDojo exec event schema）が実在し、`docs/ja/specdojo/guides/record-event-versioning-guide.md` も exec のイベントの schema として同ファイルを挙げているため、誤った記述を改めて正本の所在をそろえる必要がある。``
- F003 \[minor/vp-arc-cross-document-consistency; line=32; anchor=`"出来事が起きた時点（UTC・秒精度）。event 列を並べる第一の順序であり、同じ日時の event は種別の論理順（着手→補足→中断・完了→再開・差し戻し→解放・取消）で並べる。"`; cause=document\]: `` `ts` の説明で「同じ日時の event は種別の論理順（着手→補足→中断・完了→再開・差し戻し→解放・取消）で並べる」とあるが、`docs/ja/product/010-business-specs/020-data-model/stsd-task-execution.md`（3. 状態の判定「同時刻の再生順序」）および `src/exec/events.ts`（`typeOrder`・`orderSameTimestampEventsByState`）では `estimate`・`link` も中断・完了と同順位に含まれ、さらに直前の状態・記録者・pipeline 再開条件に応じて再生順序を決定しているため、正本参照を添えるか要約のずれを合わせる必要がある。 ``
- F004 \[minor/vp-arc-cross-document-consistency; line=13; anchor=`"task の状態遷移や補足を記録した 1 件の出来事。1 遷移 1 件で追記し、既存の event を書き換え・削除しない。"`; cause=document\]: `` `docs/ja/product/010-business-specs/060-glossary/gl-common.yaml` の `tm-event` は「タスクや成果物の状態が遷移した記録」と定義するが、本書は状態を変えない `note`・`link`・`estimate` も含む「状態遷移や補足を記録した 1 件の出来事」としており、`glossary_term_id: tm-event` で結ぶ両者の範囲をそろえる必要がある。 ``
- F005 \[major/vp-arc-technical-constraints; line=20; anchor=``"JSON Schema はなく、TypeScript 型を正本とする。根拠: 型 `src/exec/types.ts`（`ExecEventV1`・`ExecEventType`）、形の検査・追記・状態の再構成 `src/exec/events.ts`、保存先 `src/exec/project.ts`。"``; cause=document\]: ``「JSON Schema はなく」という技術前提が誤っており、`exec-event.schema.yaml` が定める未知キーの禁止・`ts` の形式・種別ごとの `meta` の型などの制約を設計者が見落とすため、schema の存在と TypeScript 型・実行時の形の検査との分担を示す必要がある。``
- F006 \[minor/vp-arc-conciseness; line=17; anchor=``"置き場所は `<task>/<UTC日時>-<乱数>.json` で、task ごとのディレクトリに分ける。同名があれば上書きせず連番（`-<n>`）を付けて別名で追記する。記録者と種別はファイル名に含めず、中身だけに持つ。"``; cause=document\]: ``ファイル名の形式と衝突時の連番（`-＜n＞`）は実装の詳細の再掲なので、追記のみ・task ごとの配置という判断情報を残して `src/exec/event-paths.ts` への参照に置き換える必要がある。``
- F007 \[minor/vp-dev-implementation-readiness; line=24; anchor=`"key_fields: [ts, task_id, type, by]"`; cause=document\]: `` `key_fields` の `ts`・`task_id`・`type`・`by` は秒精度の日時のため重複しうるのに一意でないことの説明がなく、テーブル設計で一意制約と誤読されるため、識別の意味（一意性を保証せず、個々の記録はファイルで区別すること）を補う必要がある。 ``
- F008 \[minor/vp-dev-change-impact; line=20; anchor=``"JSON Schema はなく、TypeScript 型を正本とする。根拠: 型 `src/exec/types.ts`（`ExecEventV1`・`ExecEventType`）、形の検査・追記・状態の再構成 `src/exec/events.ts`、保存先 `src/exec/project.ts`。"``; cause=document\]: ``17〜18行の配置・命名・旧形式を定義する `src/exec/event-paths.ts` が根拠に挙がっておらず、命名を変えるときの影響箇所を辿れないため、参照に加える必要がある。``
- F009 \[minor/vp-dev-change-impact; line=28; anchor=`"description: event の記録形式の版。現在は 1 だけを受け入れ、ほかの値の event は形式違反として状態の再構成を止める。"`; cause=document\]: ``形式版の説明に版を上げるときの移行規則への参照がなく、schema・既存記録・移行処理への影響を辿れないため、`record-event-versioning-guide` への参照を加える必要がある。``
- F010 \[minor/vp-dev-testability; line=19; anchor=`"形の検査に合わない event ファイルが 1 件でもあると、読み飛ばさずに状態の再構成が失敗する。"`; cause=document\]: ``event の形の検査に触れているが、記録を `exec-event.schema.yaml` と置き場・命名の規則で検査する `specdojo exec validate —records-only` に辿れないため、検証手段への参照を補う必要がある。``
- F011 \[minor/vp-qe-done-criteria; line=32; anchor=`"出来事が起きた時点（UTC・秒精度）。event 列を並べる第一の順序であり、同じ日時の event は種別の論理順（着手→補足→中断・完了→再開・差し戻し→解放・取消）で並べる。"`; cause=document\]: ``同時刻の並び順の要約が `estimate`・`link` と状態に応じた順序決定を欠き、属性の業務定義が正確であるという DC-001 を満たしきれないため、正本に合わせるか正本への参照に置き換える必要がある。``
- F012 \[minor/vp-qe-done-criteria; line=20; anchor=``"JSON Schema はなく、TypeScript 型を正本とする。根拠: 型 `src/exec/types.ts`（`ExecEventV1`・`ExecEventType`）、形の検査・追記・状態の再構成 `src/exec/events.ts`、保存先 `src/exec/project.ts`。"``; cause=document\]: ``実在する `exec-event.schema.yaml` を「ない」としており、データ検証ルール・制約を確認できるという DC-004 を満たしきれないため、schema への参照に改める必要がある。``
- F013 \[minor/vp-qe-verifiability; line=20; anchor=``"JSON Schema はなく、TypeScript 型を正本とする。根拠: 型 `src/exec/types.ts`（`ExecEventV1`・`ExecEventType`）、形の検査・追記・状態の再構成 `src/exec/events.ts`、保存先 `src/exec/project.ts`。"``; cause=document\]: ``event の適否を機械で判定する `exec-event.schema.yaml` を存在しないとしているため、読者が実行時の形の検査だけを合否基準と誤解しないよう、schema を判定基準として示す必要がある。``
- F014 \[major/vp-qe-omissions-consistency; line=21; anchor=`"type_ref: src/exec/types.ts#ExecEventV1"`; cause=document\]: `` `bdd-rulebook` は JSON Schema が正本として管理されている場合は `schema_ref`、JSON Schema がない場合は `type_ref` を選ぶと定めるが、`docs/specdojo/schemas/v1/exec-event.schema.yaml` があるのに `type_ref` を選んでいるため、`schema_ref` へ切り替えるか、型を正本とする根拠を正しく示す必要がある。 ``
- F015 \[minor/vp-qe-omissions-consistency; line=76; anchor=`"description: result などの関連する記録への名前付き参照。最後の event の参照が実行状態に引き継がれる。"`; cause=document\]: ``「最後の event の参照が実行状態に引き継がれる」とあるが、`foldEventsToState` は `refs` を持つ event があるときだけ上書きするため、「`refs` を持つ最後の event の参照」と直す必要がある。``
- F016 \[minor/vp-qe-omissions-consistency; line=80; anchor=``"遷移の扱いを補う名前付きの値。人間が中断中の task を引き取る指定（`take_over`）や、中断した pipeline の段と進行状態の参照（`pipeline_stage`・`pipeline_state_ref`）など、状態の再構成や再開の判定に使われるものがある。"``; cause=document\]: ``状態の再構成に使う `meta` の値として `take_over`・`pipeline_stage`・`pipeline_state_ref` を挙げているが、同じ秒の `claim` の順序を決める `pipeline_resume_claimed`（`src/exec/events.ts`）の業務上の意味がないため、補う必要がある。``
- F017 \[minor/vp-ux-language-consistency; line=32; anchor=`"出来事が起きた時点（UTC・秒精度）。event 列を並べる第一の順序であり、同じ日時の event は種別の論理順（着手→補足→中断・完了→再開・差し戻し→解放・取消）で並べる。"`; cause=document\]: `` `cancel` の日本語表記が行 53 の `allowed_values_detailed`（および `gl-execution.yaml`・`stsd-task-execution.md`）では「中止」であるのに対し、行 31 の `ts` の説明では「解放・取消」と表記ゆれしているため、「中止」へ統一する必要がある。 ``

`cause` は原因の所在を示す。`kata:<kind>` の指摘も成果物側の修正が必要なため、この plan に載るすべての指摘を扱う。Kata の手入れは対応する maintenance の段で行う。

plan に展開された finding は、message と同じ viewpoint ID の判定根拠に照らして解消する。未解消、根拠不足、または判断不能の場合は、理由と次のアクションを result の `進め方と型の適用` セクションに記録する。grade result サイドカーは再評価時に更新されるため、本タスクでは直接編集しない。

参照してよい文書は、宣言された文書だけに限る。具体的には、対象成果物、本セクションの rulebook / 併せて適用する rulebook / recipe / sample、`対象成果物` セクションの `depends_on` 成果物、対象成果物の frontmatter の `based_on`、プロジェクトコンテキスト（`project_context`）、個票の `入力`、カタログの `brief` である。加えて、下記「実装エビデンスと未作成の依存」に列挙した実装の根拠を読み取り専用で参照する。`入力` と `brief` は値が無いときは載せない。これらに宣言されていない他のプロジェクト文書・実装や外部の情報を独自に探索・参照しない。磨き込みは宣言された資料とこの plan 自身の記述（フェーズ説明・完了の狙い）だけを根拠に行い、不足があっても未宣言の文書を追加で読んで補わない。それでも判断できない箇所は憶測で埋めず _TODO_ / _ASSUMPTION_ として論点を残す。

本タスクの実行に必要な fully-guided の参照方針は、このセクションで完結する。確認したい場合のみ参考として、approach 全体の定義（他 approach との対比）は [[specdojo:approach-reference]]、review への適用は [[specdojo:ryu-guide]] を参照する。

### 実装エビデンスと未作成の依存

次の参照は成果物カタログの `evidence_refs` から展開した読み取り専用の実装の根拠である。`targets`、変更許可範囲、commit 対象には含めない。

- `cli:src/exec/events.ts`（implementation）: exec コマンド入口から到達する実行イベント（claim/complete/block/reopen等）のスキーマ・追記規則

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

- エンティティ・属性の業務的定義が正確に記述されていること

下流ロールの入力適合（最低ライン。各ロールの内容は作り込まず、入力として成立させる）:

- [PO] データスコープとエンティティ境界を承認できること
- [ARC] DB設計・システム設計の入力として参照できること
- [QE] データ検証ルール・制約が確認できること
- [DEV] 実装（テーブル設計・モデル定義）の基礎として参照できること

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

`共通規約 sha256:1a360f49311c9eb8c7e4fbabffa441ddd6464ab7679f6b0ccdfe7a7e17055a5b` `docs/ja/projects/prj-0001/execution/conventions/1a360f49311c9eb8c7e4fbabffa441ddd6464ab7679f6b0ccdfe7a7e17055a5b.txt`
