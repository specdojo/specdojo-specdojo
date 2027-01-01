---
specdojo:
  id: prj-0001:xep-t-full-docs-05ha-20270101t040229z-5684b902
  type: exec-plan
  rulebook: none
  task_id: T-FULL-DOCS-05HA
  name: "採点し直した指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: OPS
  approach: fully-guided
  targets:
    - cli:docs/ja/product/090-operations/opr-incident-response.md
---

# Edit Plan: T-FULL-DOCS-05HA

## 1. このフェーズで行うこと

1 度直した後の採点（grade）で残った指摘を直す。「未作成」と書いた文書が今はあるかを確かめ、あれば参照と範囲の説明を今の中身に合わせる。人が決めるまで外せない _TODO_ と _ASSUMPTION_ の印は残し、それだけが残る指摘は直さない。指摘の正本は execution/grade/results/ の対象文書の記録である。blocker と major はすべて直し、minor は同じ箇所を直すときや誤りが明らかなときに直す。指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、「判断が要る指摘」として申し送る。分量を増やして解かず、同じ内容は 1 か所にまとめるか正本を参照する。ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。確かめは許されたコマンドだけで行い、流せなかった自作の確認は validations に not_run で残さず、別の確かめ方に替えて結果を書く。型（rulebook・recipe・sample・template）が今回の題材に合わない・不足する・食い違うと気づいたら、型は変えずに、result の「申し送り」に「型の気づき」として、文書の ID、箇所、何が困ったか、直し方の案を書く。無ければ「型の気づき: なし」と書く。

## 2. 対象成果物

- `name`: 運用手順（障害対応）
- `depends_on`:
  - [[opr-index]]
  - [[opd-incident-response]]
- `based_on`（対象成果物の frontmatter）: [[opd-incident-response]]、[[opr-index]]
- 個票の `入力`: なし
- `overview`: block解除、利用制限からの復旧対応など障害対応手順を定義する
- `path`: `cli:docs/ja/product/090-operations/opr-incident-response.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-FULL-DOCS-05HA/20270101T040229Z-5684b902/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. owner ロールとしての記述ポイント

frontmatter の `owner` に記載された role の視点で成果物を記述する。owner ロールの責務と、そのロールが重視するレビュー観点は次のとおり。

- owner role: **OPS（Operations / Release Manager）**
- 責務: 文書群とツールのリリース・公開・配布・変更管理を担う。公開可否の最終判断は PO に残し、実行主体は pm-members.yaml で管理する。

このロールが重視するレビュー観点:

- リリース・公開準備: 公開、配布、ready 化、リリース判断に必要な前提や未解決事項が明示されているか。
- 運用しやすさ: 継続更新、再生成、変更管理、問い合わせ対応、障害時対応に必要な情報が読み取れるか。
- agent 委任境界: agent に最終承認、公開可否判断、説明責任を委ねる記述になっていないか。

## 4. 進め方

fully-guided は既存成果物の磨き込み専用である。雛形からの下書きや、調査して新しい値を選ぶ作業は draft で行う。対象成果物が未作成、または文脈だけの状態なら、下書きが必要なことを result に記録し、draft へ申し送る。

成果物内に `_CONTEXT_:` が残っている場合は、その指示を本文へ反映・削除せず、元の指示、未反映の箇所、必要な下書きを論点として result の `進め方と型の適用` セクションに残し、draft へ申し送る。executor / reporter pipeline では報告の `handoff` に記載し、reporter と runner が result へ転記する。

対象成果物に必要と宣言された rulebook / recipe / sample は、指定されたファイルを実際に読み込んだうえで、次の役割に沿って参照する。読み込まずに記憶や推測で代替しない。

参照ファイル（成果物カタログの rulebook ID と rulebook frontmatter から解決。`_MISSING_` は `undecided`、`not-needed`、未整備、または `kind: generated` による非適用を表す。fully-guided では通常 `not-needed` の項目だけが該当する）:

- rulebook: `cli:docs/ja/specdojo/rulebooks/opr-rulebook.md`
- 併せて適用する rulebook（記法など）: _MISSING_
- recipe: `_MISSING_`
- sample: `cli:docs/ja/specdojo/samples/opr-access-control-sample.md`

1. rulebook: `_MISSING_` でなければ指定された rulebook を読み込み、成果物が必須要素をすべて満たし、禁止事項に抵触していないかを構造面の基準として確認する。
2. 併せて適用する rulebook: `_MISSING_` でない場合は各ファイルを読み込み、記法など主 rulebook が委譲したルールに従う。主 rulebook と矛盾する場合は主 rulebook を正とする。
3. recipe: `_MISSING_` でなければ指定された recipe を読み込み、示された問い・観点・深掘り手順に沿って内容を組み立てる。
4. sample: `_MISSING_` でなければ指定された sample を読み込み、rulebook の要求を満たす完成例の形式（章・表・記述の粒度）を確認する。sample は形式の参照に限って使い、sample の業務内容・固有名詞・値を対象成果物へ転記しない。

磨き込みでは template は読み込まない。粒度・文体・表現・章構成は、既存の対象成果物を基準としてそろえる。sample は既存の対象成果物に該当する記述が無い箇所や、rulebook の要求を形式に落とす方法が判断できない箇所の参考に限る。既存の対象成果物と sample の形式が異なる場合は、rulebook の許容範囲内である限り既存の対象成果物を優先する。書き方が複数の文書間で矛盾する場合は rulebook を正とする。

### grade result から展開された finding

- F001 \[minor/vp-po-purpose-alignment; line=14; anchor=``"| _UNDECIDED_: quota で provider が再開時刻を示した場合の扱い  | 現在の実装では自動再開の対象になるため、`exec resume --due` を流す前に対象を見る | 障害対応手順 |"``; cause=document\]: ``上位方針は quota で再開時刻が示された場合に自動の再開を防ぐとしているため、`exec resume —due` を「対象を見て流す」扱いを方針の暫定措置に合わせる。``
- F002 \[major/vp-arc-cross-document-consistency; line=90; anchor=``"| 再開時刻があり、時刻を過ぎた（schedule のタスク）   | 期限の来た分をまとめて再開するときは `npx specdojo exec resume --project prj-0001 --due`、1 件なら `--task <task-id>` | 対象が `done`、または新しい理由で `blocked` になった                                      |"``; cause=document\]: `` `opd-incident-response` は quota の該当中に `exec resume —due` を流さず `—task` で1件ずつ再開し `—on-rate-limit wait` を指定しないと定めるが、本書は quota の例外なしに `—due` のまとめ再開を指示しているので、同じ暫定措置を手順に入れる。 ``
- F003 \[major/vp-arc-technical-constraints; line=147; anchor=``"| schedule のタスク | `npx specdojo exec release --project prj-0001 --task <task-id> --by <actor>`。worktree も捨てるときは `--reset-worktree` | `--reset-worktree` は退避してから破棄する       |"``; cause=document\]: `` `exec release` は claim の持ち主以外の actor だと拒否されるため、`—by ＜actor＞` に指定する役割と、人が agent のタスクを戻すときの `—force` およびその前提（run が停止していること）を示す。 ``
- F004 \[minor/vp-arc-technical-constraints; line=218; anchor=``"_TODO_: 本書の手順の模擬は未実施である。`OPS` は登録簿の項目を起票して進み具合を追い、本書を確定（`ready`）する判断の前に終える。一時のリポジトリで、利用制限の延期と `exec resume --due`、`exec unblock` と再開、変更を写した後の `--force-restart`、「停止の操作」を実行する。期待する状態は各章の完了条件とし、確認日、確認環境、操作、結果の状態、`run_id`、合否を項目に残す。手順を改訂したときは、該当する操作をやり直す。"``; cause=document\]: `利用制限からの再開、block 解除、再実行前の退避を検証環境で確認し、コマンドと前提が現行実装で成立する根拠を残す。`
- F005 \[minor/vp-arc-conciseness; line=53; anchor=``"次のいずれかに当たれば、`OPS` が `PO` へ引き上げる（_ASSUMPTION_: `opd-incident-response` の条件）。"``; cause=document\]: ``引き上げ条件の4項目は `opd-incident-response` の「体制・責任分界」の表の再掲なので、参照に置き換え、本書固有の操作だけを残す。``
- F006 \[minor/vp-arc-conciseness; line=102; anchor=``"block は人の判断や外部の対応が要る状態を表す。通常の再試行には再開を使い、`reopen` は使わない。"``; cause=document\]: ``block の定義と reopen を使わない方針は `opd-incident-response` の「block・再開・破棄の判断」の再掲なので、参照にまとめる。``
- F007 \[minor/vp-arc-conciseness; line=1; anchor=`"# SpecDojo 運用手順（障害対応）"`; cause=document\]: `大きさの指標: 本文が宣言された sample（specdojo:opr-access-control-sample）の 1.6 倍（10,000 字、sample は 6,240 字）で、上限（minor 1.5 倍・major 2.5 倍）を超えています。正本の再掲や同じ判断の言い直しを削る・まとめる・参照に置き換えてください。`
- F008 \[minor/vp-dev-testability; line=218; anchor=``"_TODO_: 本書の手順の模擬は未実施である。`OPS` は登録簿の項目を起票して進み具合を追い、本書を確定（`ready`）する判断の前に終える。一時のリポジトリで、利用制限の延期と `exec resume --due`、`exec unblock` と再開、変更を写した後の `--force-restart`、「停止の操作」を実行する。期待する状態は各章の完了条件とし、確認日、確認環境、操作、結果の状態、`run_id`、合否を項目に残す。手順を改訂したときは、該当する操作をやり直す。"``; cause=document\]: `指定した模擬ケースを実施し、確認環境、操作、期待状態と合否を記録して、手順変更後も再確認できるようにする。`
- F009 \[major/vp-qe-done-criteria; line=147; anchor=``"| schedule のタスク | `npx specdojo exec release --project prj-0001 --task <task-id> --by <actor>`。worktree も捨てるときは `--reset-worktree` | `--reset-worktree` は退避してから破棄する       |"``; cause=document\]: ``試行の破棄の手順は書かれたコマンドのままでは実行者によって拒否されるため、「個別手順が実施可能」「技術的正確性が確認できる」の完了条件を満たすように actor と `—force` の条件を直す。``
- F010 \[major/vp-qe-omissions-consistency; line=90; anchor=``"| 再開時刻があり、時刻を過ぎた（schedule のタスク）   | 期限の来た分をまとめて再開するときは `npx specdojo exec resume --project prj-0001 --due`、1 件なら `--task <task-id>` | 対象が `done`、または新しい理由で `blocked` になった                                      |"``; cause=document\]: ``quota の暫定措置（`—due` を流さない、`—on-rate-limit wait` を指定しない、見張りの自動手当てを設定しない）が手順の禁止事項から抜け、OPD と矛盾する操作になっている。``
- F011 \[note/vp-ux-language-consistency; line=42; anchor=``"| 日次 | `npx specdojo exec status --project prj-0001 --state blocked` と `--state doing` で、再開時刻を過ぎた利用制限の延期がないかを見る。あれば「障害対応手順」へ進む | `OPS`  | 再開時刻を過ぎた各タスクに、再開・保持の扱いを決めた | 朝報告、対応した登録項目 |"``; cause=document\]: `「登録項目」と「登録簿の項目」が混在しているので、どちらかにそろえると読みやすい。`
- F012 \[minor/vp-ops-operability; line=42; anchor=``"| 日次 | `npx specdojo exec status --project prj-0001 --state blocked` と `--state doing` で、再開時刻を過ぎた利用制限の延期がないかを見る。あれば「障害対応手順」へ進む | `OPS`  | 再開時刻を過ぎた各タスクに、再開・保持の扱いを決めた | 朝報告、対応した登録項目 |"``; cause=document\]: ``日次点検は schedule のタスクを見る `exec status` だけで、再開時刻を過ぎた登録簿の run を見つける操作がないので、確認先を追加する。``
- F013 \[minor/vp-ops-operability; line=157; anchor=``"新しい起動を防ぐために routine を先に無効にし、次に走っている実行を区切りで止める。コマンドは `npx specdojo` に続けて `--project prj-0001` を付ける。SIGTERM は走っているタスクが途中で切れるため使わない。"``; cause=document\]: ``単独の `grade run` の停止は区切りを待たず、評価中の agent を中断して途中の文書の結果が残らないため、例外と同じ `—run-id` での再実行を示す。``
- F014 \[minor/vp-ops-operability; line=177; anchor=``"- 閾値: `--stale-after`（既定 2 時間）は、実行中の対象を繰り返し中断と判定する場合だけ、「運用変更作業」に従い routine の定義で変える。"``; cause=document\]: `` `—stale-after` の変更は「運用変更作業」に従うとしているが、その表に該当する行がなく、承認者と戻す条件が分からないので追加する。 ``
- F015 \[major/vp-qe-config-validity; line=53; anchor=``"次のいずれかに当たれば、`OPS` が `PO` へ引き上げる（_ASSUMPTION_: `opd-incident-response` の条件）。"``; cause=document\]: `未解決の _TODO_ / _ASSUMPTION_ が残っています。`

`cause` は原因の所在を示す。`kata:<kind>` の指摘も成果物側の修正が必要なため、この plan に載るすべての指摘を扱う。Kata の手入れは対応する maintenance の段で行う。

plan に展開された finding は、message と同じ viewpoint ID の判定根拠に照らして解消する。未解消、根拠不足、または判断不能の場合は、理由と次のアクションを result の `進め方と型の適用` セクションに記録する。grade result サイドカーは再評価時に更新されるため、本タスクでは直接編集しない。

参照してよい文書は、宣言された文書だけに限る。具体的には、対象成果物、本セクションの rulebook / 併せて適用する rulebook / recipe / sample、`対象成果物` セクションの `depends_on` 成果物、対象成果物の frontmatter の `based_on`、プロジェクトコンテキスト（`project_context`）、個票の `入力`、カタログの `brief` である。加えて、下記「実装エビデンスと未作成の依存」に列挙した実装の根拠を読み取り専用で参照する。`入力` と `brief` は値が無いときは載せない。これらに宣言されていない他のプロジェクト文書・実装や外部の情報を独自に探索・参照しない。磨き込みは宣言された資料とこの plan 自身の記述（フェーズ説明・完了の狙い）だけを根拠に行い、不足があっても未宣言の文書を追加で読んで補わない。それでも判断できない箇所は憶測で埋めず _TODO_ / _ASSUMPTION_ として論点を残す。

本タスクの実行に必要な fully-guided の参照方針は、このセクションで完結する。確認したい場合のみ参考として、approach 全体の定義（他 approach との対比）は [[specdojo:approach-reference]]、review への適用は [[specdojo:ryu-guide]] を参照する。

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

owner として達成する狙い:

- 個別手順が実施可能な粒度で記述されていること

下流ロールの入力適合（最低ライン。各ロールの内容は作り込まず、入力として成立させる）:

- [ARC] 手順の技術的正確性が確認できること
- [QE] 手順の完了条件・証跡要件が確認できること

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
