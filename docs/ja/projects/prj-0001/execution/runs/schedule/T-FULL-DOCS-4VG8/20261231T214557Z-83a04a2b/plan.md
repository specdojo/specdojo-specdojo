---
specdojo:
  id: prj-0001:xep-t-full-docs-4vg8-20261231t214557z-83a04a2b
  type: exec-plan
  rulebook: none
  task_id: T-FULL-DOCS-4VG8
  name: "採点の指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: ARC
  approach: fully-guided
  targets:
    - cli:docs/ja/product/040-system-design/sysd-antigravity-agent-settings.md
---

# Edit Plan: T-FULL-DOCS-4VG8

## 1. このフェーズで行うこと

採点（grade）の指摘を直す。指摘の正本は execution/grade/results/ の対象文書の記録である。blocker と major はすべて直し、minor は同じ箇所を直すときや誤りが明らかなときに直す。指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、「判断が要る指摘」として申し送る。分量を増やして解かず、同じ内容は 1 か所にまとめるか正本を参照する。ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。確かめは許されたコマンドだけで行い、流せなかった自作の確認は validations に not_run で残さず、別の確かめ方に替えて結果を書く。型（rulebook・recipe・sample・template）が今回の題材に合わない・不足する・食い違うと気づいたら、型は変えずに、result の「申し送り」に「型の気づき」として、文書の ID、箇所、何が困ったか、直し方の案を書く。無ければ「型の気づき: なし」と書く。

## 2. 対象成果物

- `name`: システム設計（Antigravity CLIエージェント設定）
- `depends_on`:
  - [[sysd-agent-settings]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: Antigravity CLI固有の認証・モデル選択・指示読込・起動コマンド解決を定義する
- `path`: `cli:docs/ja/product/040-system-design/sysd-antigravity-agent-settings.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-FULL-DOCS-4VG8/20261231T214557Z-83a04a2b/result.md`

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

- F001 \[minor/vp-po-purpose-alignment; line=3; anchor=``"0.10.0 で外した Antigravity provider を、利用者自身のログインで改変していない公式 CLI を起動する方式で復元する。[Antigravity の FAQ](https://antigravity.google/docs/faq)（2026-12-04 確認）は、利用者自身のログインで改変していない公式 CLI の `agy -p` を使い、別の harness から tool・subagent として呼ぶことを認めています。資格情報・利用権の第三者ソフト内での直接利用、runtime の改変・迂回、外部 agent loop 向けの生のモデル proxy 化、利用権の共有・プール・転売は禁止されています。"``; cause=document\]: `Antigravity を第3の frontier 経路として採用する業務課題・期待効果と、その根拠である PJR-2T2S への参照がないため, provider 固有設計の必要性を追跡できない。`
- F002 \[minor/vp-po-decision-readiness; line=12; anchor=``"- 自動選択の評価が完了するまでは codex / claude より低い `priority` を設定し、主に by-name と `--executor-by` / `--reporter-by` で使う。"``; cause=document\]: `priority の判断が評価完了待ちの暫定と読め、PO が承認する方針が確定しているのか、何が未決なのかを判別できないため、PJR-ME20 の結論を反映して判断を確定させる必要がある。`
- F003 \[minor/vp-pm-dependency-risk; line=12; anchor=``"- 自動選択の評価が完了するまでは codex / claude より低い `priority` を設定し、主に by-name と `--executor-by` / `--reporter-by` で使う。"``; cause=document\]: ``「自動選択の評価が完了するまで」とあるが、評価の追跡先(PJR-ME20)も再評価の条件も示されず、低い `priority` を暫定で保つのか恒久の判断なのかを管理できない。``
- F004 \[minor/vp-pm-control-reporting; line=102; anchor=``"利用制限の初期検出パターンは `rate limit`、`429`、`quota`、`RESOURCE_EXHAUSTED` とする。`Resets in 4h36m50s` の形の相対時刻は、観測時刻からの経過として再開時刻へ変換する（`src/exec/limit.ts`）。実行ログで新しい制限シグナルを確認したときは `rate_limit_detection.stderr_patterns` を更新する。"``; cause=document\]: `新しい制限シグナルを観測した場合の報告先、担当 Role code、PJR または変更要求への転記条件がなく、継続課題として追跡できない。`
- F005 \[minor/vp-ba-business-value; line=3; anchor=``"0.10.0 で外した Antigravity provider を、利用者自身のログインで改変していない公式 CLI を起動する方式で復元する。[Antigravity の FAQ](https://antigravity.google/docs/faq)（2026-12-04 確認）は、利用者自身のログインで改変していない公式 CLI の `agy -p` を使い、別の harness から tool・subagent として呼ぶことを認めています。資格情報・利用権の第三者ソフト内での直接利用、runtime の改変・迂回、外部 agent loop 向けの生のモデル proxy 化、利用権の共有・プール・転売は禁止されています。"``; cause=document\]: `codex / claude の利用制限時に代替経路を確保するという業務課題、対象利用者、期待効果を記載または上位文書から参照する必要がある。`
- F006 \[minor/vp-ba-requirements-completeness; line=7; anchor=``"共通の責務分担、worktree、member 選択、保護ガードは [[sysd-agent-settings|エージェント実行・共通設計]] に従う。本書では `provider: antigravity` 固有の起動方法、モデル選択、指示読込、認証、制限検出だけを定義する。"``; cause=document\]: `対象範囲を起動方法・モデル選択・指示読込・認証・制限検出「だけ」と限定しているが、本文の中心である権限と保護境界、sandbox の fallback、既存利用者の移行が含まれず、対象範囲を正しく確認できない。`
- F007 \[minor/vp-ba-stakeholder-clarity; line=7; anchor=``"共通の責務分担、worktree、member 選択、保護ガードは [[sysd-agent-settings|エージェント実行・共通設計]] に従う。本書では `provider: antigravity` 固有の起動方法、モデル選択、指示読込、認証、制限検出だけを定義する。"``; cause=document\]: `導入部に想定利用者(provider を設定する利用者、実装・検証する開発者、運用者)と利用場面がなく、設定・移行・実機確認の各章を誰が使うのか読み取れない。`
- F008 \[minor/vp-arc-cross-document-consistency; line=12; anchor=``"- 自動選択の評価が完了するまでは codex / claude より低い `priority` を設定し、主に by-name と `--executor-by` / `--reporter-by` で使う。"``; cause=document\]: ``本書は自動選択の評価が未完了と読めるが、`prj-0001:pjr-me20-antigravity-codex-trial` は 2026-10-10 に done となり「priority・proficiency は据え置き、自動選択の対象に加えない」と結論しているため、評価済みの判断に合わせて記述を改める必要がある。``
- F009 \[minor/vp-arc-cross-document-consistency; line=62; anchor=``"認証は利用者が `agy` で行い、機械ローカルの `~/.gemini/` に保持する。repository の provider 設定、member、plan、evidence へ token、cookie、認証ファイルの内容を記録しない。devcontainer では `~/.gemini` の永続化ボリュームを利用するが、その内容は成果物・保護設定の対象外とする。"``; cause=document\]: ``本書は認証を `~/.gemini/` に保持し devcontainer でもその永続化ボリュームを使うとするが、`tsd-home-mac-dev-server` は Antigravity CLI の設定・認証を `/home/node/.config/antigravity`(`specdojo-antigravity`)、`~/.gemini` を Gemini CLI 用としており、保存先の記述をそろえる必要がある。``
- F010 \[minor/vp-arc-cross-document-consistency; line=58; anchor=``"対話型オーケストレーターはファイル定義 agent ではなく、`npm run orch:agy` が `gemini-pro-orchestrator`、`npm run orch:agy-neon` が `gemini-pro-orchestrator-neon` を指定し、指示を `-i` で渡して起動する。`config scaffold` が追加するスクリプトは `orchestrator launch --prompt-file` を使い、Linux・macOS では本文を、改行を引数で渡せない Windows ではファイルを読むよう求める 1 行を渡す。渡す本文は、`config scaffold` が追加する両スクリプトでは `.specdojo/antigravity/orchestrator.md`、SpecDojo 本体のプロジェクトリポジトリ（specdojo-specdojo）に手で書いた `orch:agy` では正本の `.agents/specdojo-orchestrator.agent.md` とする。本体のプロジェクトリポジトリに `orch:agy-neon` はない。"``; cause=document\]: ``本書は specdojo-specdojo の `orch:agy` が渡す本文を `.agents/specdojo-orchestrator.agent.md` とするが、同リポジトリの `package.json` の `orch:agy` は `—prompt-file .specdojo/antigravity/orchestrator.md` を指定しており、現在の起動設定に合わせて記述を改める必要がある。``
- F011 \[minor/vp-arc-technical-constraints; line=66; anchor=``"agy 1.4.12 の `--settings` は JSON またはファイルパスを取り、セッション内だけに適用する（2026-11-02 のローカル `agy --version` / `agy --help` で確認）。通常の scaffold は `settings.edit.json`、`settings.review.json`、`settings.report.json`、`settings.orchestrator.json` を `.specdojo/antigravity/` へ配置し、ユーザーのグローバル設定を書き換えない。"``; cause=document\]: `1.4.12・1.5.24・1.5.25 の確認結果が各所に分かれ、対応する agy の最低版と動作保証の対象版が示されていない。配布 README の「agy 1.4.12 以上」との関係も含め、互換条件を一か所に明記する必要がある。`
- F012 \[minor/vp-arc-conciseness; line=58; anchor=``"対話型オーケストレーターはファイル定義 agent ではなく、`npm run orch:agy` が `gemini-pro-orchestrator`、`npm run orch:agy-neon` が `gemini-pro-orchestrator-neon` を指定し、指示を `-i` で渡して起動する。`config scaffold` が追加するスクリプトは `orchestrator launch --prompt-file` を使い、Linux・macOS では本文を、改行を引数で渡せない Windows ではファイルを読むよう求める 1 行を渡す。渡す本文は、`config scaffold` が追加する両スクリプトでは `.specdojo/antigravity/orchestrator.md`、SpecDojo 本体のプロジェクトリポジトリ（specdojo-specdojo）に手で書いた `orch:agy` では正本の `.agents/specdojo-orchestrator.agent.md` とする。本体のプロジェクトリポジトリに `orch:agy-neon` はない。"``; cause=document\]: ``対話型の npm script、モデル、指示本文の渡し方、本体リポジトリとの差は `sysd-orchestrator-agent-settings` に同じ内容があるため、同書への参照に置き換えられる。``
- F013 \[minor/vp-arc-conciseness; line=84; anchor=``"headless の edit は、全コマンドを `command(*)` で許可し、危険な操作を deny で止める。headless では allow の無いコマンドが確認できずに拒否され、作業全体が打ち切られる。モデルが選ぶコマンドは回ごとに変わるため、許可の一覧を広げる形では追いつかない。2026-12-04 に確認した上記の CLI 権限仕様では deny が allow より優先され、POSIX の `command(...)` は単語単位のリテラル前方一致で照合する。既存プロファイルにも起動時に `command(*)` を足す。ファイルは書き換えず、独自の allow・deny・ask を保持する。配布原本の allow を持たない既存プロファイルも同じく headless で止まるため、足さない理由がない。他の役割には足さない。deny は git の add・commit・push・config・reset、gh、`rm -rf`、sudo、秘密情報の読み取り、保護設定・`.git` への書き込みを保つ。"``; cause=document\]: ``git の add・commit・push、保護設定、`.git` への deny の列挙が、同じ章の表、全役割の deny の説明、次段落の command の deny と重なるため、一か所にまとめられる。``
- F014 \[minor/vp-arc-conciseness; line=1; anchor=`"# Antigravity CLI エージェント設定"`; cause=document\]: `大きさの指標: 本文が宣言された sample（specdojo:sysd-head-office-product-lookup-sample）の 2.05 倍（10,895 字、sample は 5,323 字）で、上限（minor 1.5 倍・major 2.5 倍）を超えています。正本の再掲や同じ判断の言い直しを削る・まとめる・参照に置き換えてください。`
- F015 \[minor/vp-dev-implementation-readiness; line=12; anchor=``"- 自動選択の評価が完了するまでは codex / claude より低い `priority` を設定し、主に by-name と `--executor-by` / `--reporter-by` で使う。"``; cause=document\]: ``「低い `priority`」が数値の大小のどちらを指すか不明で、member 表にも値がない。配布 template では codex 1・claude 2 に対し Antigravity は 4〜5 であり、数値を小さく設定する誤りを防ぐため、値の向きと設定値を示す必要がある。``
- F016 \[minor/vp-dev-testability; line=106; anchor=`"1. schema と catalog の検証が成功する。"`; cause=document\]: `schema・catalog の検証と、後続の dry-run の確認に実行コマンドが示されず、設定変更後に何を流せばよいか本文から分からない。コマンドまたは hub の検証手順への参照を加える必要がある。`
- F017 \[minor/vp-qe-done-criteria; line=3; anchor=``"0.10.0 で外した Antigravity provider を、利用者自身のログインで改変していない公式 CLI を起動する方式で復元する。[Antigravity の FAQ](https://antigravity.google/docs/faq)（2026-12-04 確認）は、利用者自身のログインで改変していない公式 CLI の `agy -p` を使い、別の harness から tool・subagent として呼ぶことを認めています。資格情報・利用権の第三者ソフト内での直接利用、runtime の改変・迂回、外部 agent loop 向けの生のモデル proxy 化、利用権の共有・プール・転売は禁止されています。"``; cause=document\]: `非対話 pipeline という目的は示されているが、Antigravity を採用する業務要件、その出典、設計方針との対応が記載されていない。`
- F018 \[minor/vp-qe-verifiability; line=110; anchor=`"5. 実タスクでは executor evidence、親 runner 検証、reporter、統合までを確認する。"`; cause=document\]: `「統合までを確認する」だけでは期待する状態や必要証跡が定まらないため、各 stage の成功状態、evidence、統合結果の判定条件を明示する必要がある。`
- F019 \[minor/vp-qe-omissions-consistency; line=54; anchor=``"`agy` は repository root まで探索し、`AGENTS.md`、`.agents/rules/*.md`、`.agents/skills/<name>/SKILL.md` を読む。プロジェクト共通の言語・安全規則は `AGENTS.md`、環境別の薄い規則ラッパーは `.agents/rules/`、再利用手順は `.agents/skills/` を正本とする。"``; cause=document\]: ``agy が読む場所を `AGENTS.md`・rules・skills の3つに限って説明しているが、`sysd-execution-security` は `.agent/`・`_agents/`・`_agent/` を agy が `.agents/` と同じに読む別名として保護しており、本書にはこれらの別名や `.agents/agents/`・plugins の扱いがない。指示読込の正本として、読込対象と使わないものを明記するか同書へ参照する必要がある。``
- F020 \[minor/vp-qe-omissions-consistency; line=114; anchor=`"CLI の更新は [[opr-agent-cli-update|外部エージェントCLI更新]]、block 後の再開は [[specdojo:exec-operation-guide|exec運用ガイド]]、設計全体の所在は [[sysd-index|システム設計索引]] を参照する。"`; cause=document\]: ``関連文書に横断ルール `sysd-cross-cutting-policy` と重要フロー `sysd-critical-flows` への導線がなく、保護・利用制限の設計が従う Rule ID も示されていないため、rulebook の「検証観点・関連文書」の要件を満たしていない。``
- F021 \[minor/vp-ux-readability; line=86; anchor=``"command の経路は `write_file` の deny を通らない。edit には、書き換えのオプションが先頭に来る `sed -i`・`sed --in-place`・`sort -o` などと、runner の Git 状態の検査だけでは止めきれない Git metadata（ほかの branch・tag・stash・worktree・object）を書き換える git のサブコマンド（update-ref・tag・stash・checkout・switch・rebase・merge・worktree・gc・`branch -f`・`branch -D` など）を deny で足す（`src/exec/antigravity-session.ts` の `ANTIGRAVITY_WRITE_COMMAND_DENY`・`ANTIGRAVITY_GIT_WRITE_ACTIONS`）。単語単位の前方一致は、`sed -e ... -i`・`find . -delete`・`sort in -o out`・`git -C . commit`・リダイレクトや任意のコマンドでの書き込みを止めきれない。この deny は境界ではなく早めに止める補助であり、境界は次の runner の検査とする。agy 1.5.24 の実機では、`sed -i 's/a/b/' f` は deny で止まって作業は続き、`sed -e 's/a/b/' -i f` はすり抜けて保護設定を書き換えた。`--sandbox` は task worktree の中の保護設定への書き込みを止めなかった。保護設定はファイル内容の前後比較（agent の終了直後と統合の前の再検査）で、書いた手段によらず block する。`.git` は HEAD・local config の変更と、branch・tag の移動、agent worktree からの stash、hook のファイルの変更を block する（基準と残る範囲は [[specdojo:exec-config-guide|exec設定ガイド]] の「親 runner が実行する設定と Git 状態の変更ガード」）。それ以外の Git metadata への command での書き込みと agy の `--sandbox` で書ける範囲は、実機確認の申し送りに含める。独自の `ask` に一致するコマンドは headless で引き続き拒否されるため、止まる場合は利用者が独自ルールとグローバル設定を確認する。この形の動作は agy 1.5.24 を対象とする（1.5.24 では `git branch` が allow に無いだけで作業全体が打ち切られた）。"``; cause=document\]: ``一つの段落に deny の対象、前方一致の限界、runner を境界とする判断、実機の結果、申し送り、`ask` の扱い、対象版が連続し、最も重要な「境界は runner の検査」という判断が埋もれている。論点ごとに段落か箇条書きへ分ける必要がある。``
- F022 \[minor/vp-ux-user-flow; line=92; anchor=`"### 6.1. 既存利用者の移行"`; cause=document\]: `既存利用者の移行は起動コマンド、member の mode、npm script にも及ぶのに「権限と保護境界」の小節に置かれ、目次から移行手順を探しにくいため、独立した章にする必要がある。`
- F023 \[minor/vp-ux-language-consistency; line=58; anchor=``"対話型オーケストレーターはファイル定義 agent ではなく、`npm run orch:agy` が `gemini-pro-orchestrator`、`npm run orch:agy-neon` が `gemini-pro-orchestrator-neon` を指定し、指示を `-i` で渡して起動する。`config scaffold` が追加するスクリプトは `orchestrator launch --prompt-file` を使い、Linux・macOS では本文を、改行を引数で渡せない Windows ではファイルを読むよう求める 1 行を渡す。渡す本文は、`config scaffold` が追加する両スクリプトでは `.specdojo/antigravity/orchestrator.md`、SpecDojo 本体のプロジェクトリポジトリ（specdojo-specdojo）に手で書いた `orch:agy` では正本の `.agents/specdojo-orchestrator.agent.md` とする。本体のプロジェクトリポジトリに `orch:agy-neon` はない。"``; cause=document\]: `「ファイル定義 agent」を公式用語の custom agent に改め、SpecDojo member、primary agent、subagent の違いと対応関係を定義する必要がある。`
- F024 \[minor/vp-ops-release-readiness; line=118; anchor=`"実 agy は認証・使用枠を伴うため sandbox 内では起動しない。秘密情報を含まない使い捨て project / product repository と task worktree を使い、次を記録する。"`; cause=document\]: `実機確認の項目に実施済み・未実施の区別と記録先の個票がなく、本文中の agy 1.5.24 で確認済みの内容との関係も分からないため、運用適用の前に何が残るか判断できない。`
- F025 \[minor/vp-ops-release-readiness; line=124; anchor=``"5. 統合後に [[prj-0001:pm-orchestrator-playbook|運用プレイブック]] の PJR-JSEY を実行し、実際の `exec run --register` の executor・親検証・reporter・統合の証跡を個票と result に記録する。"``; cause=document\]: `運用プレイブックは PJR-JSEY を claude-executor で流すとしており、手順どおりに実行しても agy の動作確認にならない。agy の member を executor・reporter に指定することを本手順に明記する必要がある。`
- F026 \[major/vp-qe-config-validity; line=88; anchor=``"_ASSUMPTION_: 公開仕様では `--settings` と既存グローバル・project 設定の permission 配列が結合されるか置換されるかを確定できない。今回確認したのは session-only の help と生成 JSON の内容・起動引数であり、Claude と同等の隔離を実証したとは扱わない。独立した複数の `--settings` のマージには依存せず、必須ルールを毎回一つの JSON に含める。既存の deny / ask が残って許可を狭める場合や、置換によって利用者独自ルールが失われる場合は実機確認が必要である。追加の独自制限は各役割プロファイルへ明示する。"``; cause=document\]: `未解決の _TODO_ / _ASSUMPTION_ が残っています。`

`cause` は原因の所在を示す。`kata:<kind>` の指摘も成果物側の修正が必要なため、この plan に載るすべての指摘を扱う。Kata の手入れは対応する maintenance の段で行う。

plan に展開された finding は、message と同じ viewpoint ID の判定根拠に照らして解消する。未解消、根拠不足、または判断不能の場合は、理由と次のアクションを result の `進め方と型の適用` セクションに記録する。grade result サイドカーは再評価時に更新されるため、本タスクでは直接編集しない。

参照してよい文書は、宣言された文書だけに限る。具体的には、対象成果物、本セクションの rulebook / 併せて適用する rulebook / recipe / sample、`対象成果物` セクションの `depends_on` 成果物、対象成果物の frontmatter の `based_on`、プロジェクトコンテキスト（`project_context`）、個票の `入力`、カタログの `brief` である。加えて、下記「実装エビデンスと未作成の依存」に列挙した実装の根拠を読み取り専用で参照する。`入力` と `brief` は値が無いときは載せない。これらに宣言されていない他のプロジェクト文書・実装や外部の情報を独自に探索・参照しない。磨き込みは宣言された資料とこの plan 自身の記述（フェーズ説明・完了の狙い）だけを根拠に行い、不足があっても未宣言の文書を追加で読んで補わない。それでも判断できない箇所は憶測で埋めず _TODO_ / _ASSUMPTION_ として論点を残す。

本タスクの実行に必要な fully-guided の参照方針は、このセクションで完結する。確認したい場合のみ参考として、approach 全体の定義（他 approach との対比）は [[specdojo:approach-reference]]、review への適用は [[specdojo:ryu-guide]] を参照する。

### 実装エビデンスと未作成の依存

次の参照は成果物カタログの `evidence_refs` から展開した読み取り専用の実装の根拠である。`targets`、変更許可範囲、commit 対象には含めない。

- `cli:src/exec/agent-config.ts`（implementation）: providers.antigravityのcommand_templateとcommand_params解決規則
- `cli:src/exec/agent-protected-config.ts`（implementation）: agent指示ディレクトリとroot指示ファイルの固定保護規則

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
