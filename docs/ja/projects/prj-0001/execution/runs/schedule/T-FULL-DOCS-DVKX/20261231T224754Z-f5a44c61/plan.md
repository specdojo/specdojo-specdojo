---
specdojo:
  id: prj-0001:xep-t-full-docs-dvkx-20261231t224754z-f5a44c61
  type: exec-plan
  rulebook: none
  task_id: T-FULL-DOCS-DVKX
  name: "採点の指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: ARC
  approach: fully-guided
  targets:
    - cli:docs/ja/product/040-system-design/sysd-opencode-agent-settings.md
---

# Edit Plan: T-FULL-DOCS-DVKX

## 1. このフェーズで行うこと

採点（grade）の指摘を直す。指摘の正本は execution/grade/results/ の対象文書の記録である。blocker と major はすべて直し、minor は同じ箇所を直すときや誤りが明らかなときに直す。指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、「判断が要る指摘」として申し送る。分量を増やして解かず、同じ内容は 1 か所にまとめるか正本を参照する。ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。確かめは許されたコマンドだけで行い、流せなかった自作の確認は validations に not_run で残さず、別の確かめ方に替えて結果を書く。型（rulebook・recipe・sample・template）が今回の題材に合わない・不足する・食い違うと気づいたら、型は変えずに、result の「申し送り」に「型の気づき」として、文書の ID、箇所、何が困ったか、直し方の案を書く。無ければ「型の気づき: なし」と書く。

## 2. 対象成果物

- `name`: システム設計（opencodeエージェント設定）
- `depends_on`:
  - [[sysd-agent-settings]]
  - [[tsd-ollama-opencode]]
- `based_on`（対象成果物の frontmatter）: [[tsd-ollama-opencode]]
- 個票の `入力`: なし
- `overview`: opencode（Ollama等ローカルLLM含む）固有の認証・モデル選択・エージェント定義・起動コマンド解決を定義する
- `path`: `cli:docs/ja/product/040-system-design/sysd-opencode-agent-settings.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-FULL-DOCS-DVKX/20261231T224754Z-f5a44c61/result.md`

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

- rulebook: `cli:docs/ja/specdojo/rulebooks/sysd-rulebook.md`
- 併せて適用する rulebook（記法など）: _MISSING_
- recipe: `_MISSING_`
- sample: `cli:docs/ja/specdojo/samples/sysd-head-office-product-lookup-sample.md`

1. rulebook: `_MISSING_` でなければ指定された rulebook を読み込み、成果物が必須要素をすべて満たし、禁止事項に抵触していないかを構造面の基準として確認する。
2. 併せて適用する rulebook: `_MISSING_` でない場合は各ファイルを読み込み、記法など主 rulebook が委譲したルールに従う。主 rulebook と矛盾する場合は主 rulebook を正とする。
3. recipe: `_MISSING_` でなければ指定された recipe を読み込み、示された問い・観点・深掘り手順に沿って内容を組み立てる。
4. sample: `_MISSING_` でなければ指定された sample を読み込み、rulebook の要求を満たす完成例の形式（章・表・記述の粒度）を確認する。sample は形式の参照に限って使い、sample の業務内容・固有名詞・値を対象成果物へ転記しない。

磨き込みでは template は読み込まない。粒度・文体・表現・章構成は、既存の対象成果物を基準としてそろえる。sample は既存の対象成果物に該当する記述が無い箇所や、rulebook の要求を形式に落とす方法が判断できない箇所の参考に限る。既存の対象成果物と sample の形式が異なる場合は、rulebook の許容範囲内である限り既存の対象成果物を優先する。書き方が複数の文書間で矛盾する場合は rulebook を正とする。

### grade result から展開された finding

- F001 \[minor/vp-po-decision-readiness; line=313; anchor=``"`enabled_providers` による制限はどちらにも入れていない。"``; cause=document\]: `` `enabled_providers` による制限を本体・配布原本とも入れていないと述べるだけで、入れない理由、残る影響、入れるべき条件がない。採否を承認できるよう、判断理由と影響を1文で補う必要がある。 ``
- F002 \[minor/vp-ba-stakeholder-clarity; line=3; anchor=`"SpecDojo CLI と OpenCode を組み合わせ、Ollama のローカルLLMでマルチエージェント実行を行うための設定・構成を定義する。"`; cause=document\]: `本書を使う人（導入・設定する開発者、実行を運用する人など）と利用場面が導入文にない。前回の指摘のうち承認担当の明記は本文に求めない事項であり、残るのは利用者と利用場面の記述だけである。`
- F003 \[minor/vp-arc-cross-document-consistency; line=145; anchor=``"member は全員 `stage_role`（`executor` / `reporter`）を持つ pipeline 構成とし、単体で edit/review を完結する legacy 構成は使わない。"``; cause=document\]: ``「member は全員 `stage_role` を持つ」とあるが、`.specdojo/agent-members.yaml` の `gemma26-translator` は `stage_role` も `mode` も持たない。翻訳用 member を例外として示す必要がある。``
- F004 \[minor/vp-arc-cross-document-consistency; line=157; anchor=``"- bash は deny を基点とする許可リストとし、`git reset --hard`・`git clean` など未列挙のコマンドを拒む。`git push`、`rm -rf`、全 `gh` は明示して deny する。差分に残る削除のため、`docs/`・`src/`・`tests/` 配下の `git rm` だけを許可する。"``; cause=document\]: ``3つの executor 定義に共通の境界として `git rm` の許可と `git push`・`rm -rf`・全 `gh` の明示 deny を記すが、`.opencode/agents/opencode-grade-executor.md` にはどれもなく、既定の deny で拒む構成である。定義ごとの違いを示すか、共通部分だけの記述に直す必要がある。``
- F005 \[minor/vp-arc-cross-document-consistency; line=21; anchor=``"OpenCode は Qwen 3.8 と Gemma 4 を実体 member で使い分ける。ただし全 agent は同じ `opencode` provider を使い、`max_concurrency: 1` により同時実行を1件へ制限して、異なるモデルの同時ロードを防ぐ。"``; cause=document\]: `` `max_concurrency: 1` が異なるモデルの同時ロードを防ぐとしているが、`tsd-ollama-opencode` の「モデルの使い分けと同時実行」は、使い終えたモデルが保持時間の間メモリに残り、続けて別のモデルを使うと2つがロードされた状態になると記す。防げるのは同時推論だけであると直す必要がある。 ``
- F006 \[minor/vp-arc-cross-document-consistency; line=97; anchor=``"| `ollama-local` | `qwen3.8:27b-mlx-work-64k` | ○    | 汎用作業・コード寄りタスク | `qwen-*`                                                                                               |"``; cause=document\]: ``「使用モデル」の表は `qwen-*` を汎用・コード寄りの実体として示すが、`.specdojo/agent-members.yaml` では `qwen-*` の全 member が `disabled: true` で自動選択に入らない。`omlx` の行と同じく無効であることと、使う場合の指名方法を示す必要がある。``
- F007 \[minor/vp-arc-cross-document-consistency; line=223; anchor=``"OpenCode の executor（edit / review）は `websearch` と `webfetch` を利用できるため、`capabilities: [web_search]` とする。reporter は渡された evidence だけを扱うため capability を持たせない。配布する `priority` は 3 で、codex（1）と claude（2）が適合する間はその後の候補になる。個票の `difficulty` と `routing` で担当を決める場合は、routing の指名が優先する。"``; cause=document\]: ``reporter には capability を持たせないとしているが、`.specdojo/agent-members.yaml` の `gemma-reporter`・`gemma26-reporter` は `document_authoring`、`qwen-reporter` は `code_generation` を持つ。`web_search` を持たせないという意味に直すか、配布原本に限る記述にする必要がある。``
- F008 \[minor/vp-arc-cross-document-consistency; line=193; anchor=``"| `opencode-grade-executor.md`         | CLI         | -    | grade 用 executor              |"``; cause=document\]: `` `opencode-grade-executor.md` を「grade 用 executor」として載せているが、`.specdojo/exec-defaults.yaml` の `command_params`（`by_mode`・`by_nickname`）にこの定義を選ぶ割当がない。どの member や指定で使われるのか、現在は自動では使われないのかを示す必要がある。 ``
- F009 \[minor/vp-arc-cross-document-consistency; line=87; anchor=``"| model    | `ollama-local/qwen3.8:27b-mlx-work-64k` | agent 未指定時のデフォルト                   |"``; cause=document\]: ``本体のプロジェクトの既定の `model` を `ollama-local/qwen3.8:27b-mlx-work-64k` と記すが、正本の `opencode.json` は `ollama-local/muse-glimmer-1.5:30b-mlx-work-64k` である。現在の値に直すか、値を書かず正本を参照させる必要がある。``
- F010 \[minor/vp-arc-cross-document-consistency; line=93; anchor=``"`opencode.json` に定義したモデルのうち、`.specdojo/agent-members.yaml` の実体 member が `model` で選んだものを使う。「配布」は配布原本の `opencode.json` にもあるもので、ほかは本体のプロジェクトだけが持つ。"``; cause=document\]: ``「使用モデル」の表に `muse-glimmer-1.5:30b-mlx-work-64k` がない。`opencode.json` はこのモデルを定義し、`.specdojo/agent-members.yaml` の有効な `muse-executor`・`muse-expert-executor`・`muse-reporter` が使い、`.specdojo/exec-defaults.yaml` の `routing` は全難易度の reporter に `muse-reporter` を指名している。行を追加し、Qwen と Gemma だけを使い分けるとする設計方針の記述も合わせる必要がある。``
- F011 \[minor/vp-arc-cross-document-consistency; line=35; anchor=`"3層の共通責務は親設計に従う。OpenCode agent は、OpenCode 固有の permission、モデル、agent 定義を使用して plan を処理する。Ollama はモデルのロード、推論、OpenAI 互換 API の提供だけを担い、タスク管理やファイル編集は行わない。"`; cause=document\]: ``「3層の共通責務は親設計に従う」とあるが、`sysd-agent-settings` の「設計方針・責務境界」の表は SpecDojo CLI、agent、`specdojo exec run`、orchestrator の4層である。層の数を合わせるか、数を書かない表現に直す必要がある。``
- F012 \[minor/vp-arc-technical-constraints; line=21; anchor=``"OpenCode は Qwen 3.8 と Gemma 4 を実体 member で使い分ける。ただし全 agent は同じ `opencode` provider を使い、`max_concurrency: 1` により同時実行を1件へ制限して、異なるモデルの同時ロードを防ぐ。"``; cause=document\]: ``同時実行を1件にしても、前のモデルは保持時間の間メモリに残るため、executor と reporter でモデルが異なると2モデル分のメモリを使いうる。この制約を示し、保持時間とロード数の上限は `tsd-ollama` の「メモリ安定化設定」を参照させる必要がある。``
- F013 \[major/vp-arc-conciseness; line=257; anchor=``"ローカル Ollama を provider とする本構成では、アカウントベースの limit という考え方が他 provider と根本的に異なる。クラウド provider のような rate limit（秒〜分で回復）、session limit（5時間枠など）、quota（週次・月次の利用枠）は存在しない。失敗要因はローカル資源で、回復までの長さは秒〜分とみて待機後に再試行する。kind への正規化は `src/exec/limit.ts` を正とする。"``; cause=document\]: `クラウド型の利用枠を前提とせずローカル資源を主因とする判断が、1章、8.3節の冒頭、この段落、表の後の段落で繰り返されている。1章の方針と8.3節の表に集約し、ほかは固有の例外だけ残せば判断情報を失わずに短くできる。`
- F014 \[minor/vp-arc-conciseness; line=109; anchor=``"`.opencode/AGENTS.md` は自動読込対象ではないため、使用する場合は `instructions` に明示する。現在は project root の `AGENTS.md` を共通ルールの正本とする。"``; cause=document\]: `` `.opencode/AGENTS.md` を `instructions` に明示することと root の `AGENTS.md` を正本とすることが、1章、5.4節、6章で重複している。6章に集約し、ほかは削るか参照に置き換えられる。 ``
- F015 \[major/vp-arc-conciseness; line=1; anchor=`"# OpenCode エージェント設定（Ollama）"`; cause=document\]: `大きさの指標: 本文が宣言された sample（specdojo:sysd-head-office-product-lookup-sample）の 2.77 倍（14,744 字、sample は 5,323 字）で、上限（minor 1.5 倍・major 2.5 倍）を超えています。正本の再掲や同じ判断の言い直しを削る・まとめる・参照に置き換えてください。`
- F016 \[minor/vp-dev-implementation-readiness; line=315; anchor=`"新しく導入するプロジェクトは次の順で確かめ、期待結果を満たさなければ次へ進まない。"`; cause=document\]: ``導入順序が設定済みの状態から始まり、設定の配置と、配布タグではない `*-mlx-work-64k` 派生モデルの作成が前提として示されていない。`tsd-ollama-opencode` または `templates/opencode/README.md` の手順への参照を加える必要がある。``
- F017 \[minor/vp-dev-testability; line=331; anchor=`"## 14. 検証観点・関連文書"`; cause=document\]: ``テストファイルと期待結果は示されたが、実行コマンドと、`exec-defaults.yaml`・`agent-members.yaml` を変えた後の schema 検証方法がない。前回の major のうちテスト対象と期待結果は解消し、残りは補足で足りるため minor とする。親設計の `npm run test:unit` への参照と schema 検証の行を加える必要がある。``
- F018 \[minor/vp-qe-verifiability; line=23; anchor=``"コンテキスト長は 64k とする。fully-guided の磨き込みタスクは rulebook / recipe と `depends_on` 成果物、対象成果物をまとめて読み込むため、32k では作業セットが収まらず agent がツール呼び出しに至らないまま終了（result 未記入のまま exit 0）する事象が確認された。64k にして作業セットに余裕を持たせる。ただし KV キャッシュは 32k 比でおおよそ倍のメモリを消費するため、ホスト側 Ollama の空きメモリを前提として確認する。"``; cause=document\]: `64k の文脈長と空きメモリを前提として確認するとしながら、確認方法と合否条件がない。派生モデルの設定値の確認方法と、メモリの判断目安または参照先を示す必要がある。`
- F019 \[minor/vp-qe-omissions-consistency; line=3; anchor=`"SpecDojo CLI と OpenCode を組み合わせ、Ollama のローカルLLMでマルチエージェント実行を行うための設定・構成を定義する。"`; cause=document\]: `rulebook が求める目的・適用範囲のうち、利用者と対象外（Ollama 本体の導入、派生モデルの作成など）が明示されていない。前回の major のうち、共通事項と CLI 更新の委譲先は1章と14章で示されたため、残る欠落を minor とする。`
- F020 \[minor/vp-ux-user-flow; line=321; anchor=`"| 3   | 単一タスクの実行                               | executor・親検証・reporter の証跡が残り、保護違反がない      |"`; cause=document\]: `単一タスクと複数タスクの確認には実行コマンドも参照先もなく、4段とも失敗時に見る文書が示されていない。親設計の実行コマンドと、失敗要因の表または exec運用ガイドへの導線を加える必要がある。`
- F021 \[minor/vp-ops-operability; line=264; anchor=``"| 接続不可           | Ollama の停止・名前解決の失敗             | -            | `connection_error_detection` で制限と分ける               |"``; cause=document\]: ``Ollama の停止や名前解決の失敗は「制限と分ける」と書くだけで、検出後に切り替えるのか失敗とするのか、運用者が何を確認して再開するのかが分からない。動作と、`tsd-ollama-opencode` の疎通確認への参照を示す必要がある。``
- F022 \[minor/vp-ops-operability; line=255; anchor=``"同一ホストの資源を共有するため、別 opencode member への `try_next` では復旧しにくい。主な復旧手段は待機後の再試行であり、初回待機をモデル再ロード/メモリ解放にかかる時間に合わせて長めに取る。`max_attempts: 3` は初回を含むため、待機は 120 秒と 240 秒の 2 回になる。配布原本 `templates/init-exec-defaults.yaml` は OpenCode の `rate_limit_policy` を持たず、導入先はグローバル既定（初回 60 秒・倍率 3、待機は 60 秒と 180 秒）で動く。モデルの再ロードが間に合わない場合は、上の上書きを足す。グローバルの `rate limit` / `429` パターンは Ollama の主たる失敗要因と一致しないため、上書きで OpenCode 固有のシグナルに置き換える。誤検出範囲を確認してから stderr pattern を追加・調整する。"``; cause=document\]: ``待機後の再試行を主な復旧手段とし、待機を120秒と240秒の2回とするが、`src/exec/run/agent.ts` の `runWithRetry` では、この再試行は自動選択の実行だけに働く。1章が求める member の指名と `—on-rate-limit stop` の実行では再試行せず止まる。適用条件と、止まった後は運用者が再開することを示す必要がある。``

`cause` は原因の所在を示す。`kata:<kind>` の指摘も成果物側の修正が必要なため、この plan に載るすべての指摘を扱う。Kata の手入れは対応する maintenance の段で行う。

plan に展開された finding は、message と同じ viewpoint ID の判定根拠に照らして解消する。未解消、根拠不足、または判断不能の場合は、理由と次のアクションを result の `進め方と型の適用` セクションに記録する。grade result サイドカーは再評価時に更新されるため、本タスクでは直接編集しない。

参照してよい文書は、宣言された文書だけに限る。具体的には、対象成果物、本セクションの rulebook / 併せて適用する rulebook / recipe / sample、`対象成果物` セクションの `depends_on` 成果物、対象成果物の frontmatter の `based_on`、プロジェクトコンテキスト（`project_context`）、個票の `入力`、カタログの `brief` である。加えて、下記「実装エビデンスと未作成の依存」に列挙した実装の根拠を読み取り専用で参照する。`入力` と `brief` は値が無いときは載せない。これらに宣言されていない他のプロジェクト文書・実装や外部の情報を独自に探索・参照しない。磨き込みは宣言された資料とこの plan 自身の記述（フェーズ説明・完了の狙い）だけを根拠に行い、不足があっても未宣言の文書を追加で読んで補わない。それでも判断できない箇所は憶測で埋めず _TODO_ / _ASSUMPTION_ として論点を残す。

本タスクの実行に必要な fully-guided の参照方針は、このセクションで完結する。確認したい場合のみ参考として、approach 全体の定義（他 approach との対比）は [[specdojo:approach-reference]]、review への適用は [[specdojo:ryu-guide]] を参照する。

### 実装エビデンスと未作成の依存

次の参照は成果物カタログの `evidence_refs` から展開した読み取り専用の実装の根拠である。`targets`、変更許可範囲、commit 対象には含めない。

- `cli:src/exec/agent-config.ts`（implementation）: exec コマンド入口から到達するproviders.opencodeのcommand_template解決規則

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

- 技術的制約・依存関係が識別できること

下流ロールの入力適合（最低ライン。各ロールの内容は作り込まず、入力として成立させる）:

- [BA] 設計トピックの採用理由・制約が業務要件と整合していること
- [PO] 設計方針を承認できること
- [QE] テスト設計・検証観点の参照として使えること
- [DEV] 実装の基礎として参照できること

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
