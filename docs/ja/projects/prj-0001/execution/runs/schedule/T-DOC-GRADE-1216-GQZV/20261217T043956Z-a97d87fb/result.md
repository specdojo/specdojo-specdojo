---
specdojo:
  id: prj-0001:xrr-t-doc-grade-1216-gqzv-20261217t043956z-a97d87fb
  type: exec-result
  task_id: T-DOC-GRADE-1216-GQZV
  mode: review
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-GQZV/20261217T043956Z-a97d87fb/plan.md
  started_at: "2026-12-17T04:40:08.484Z"
  completed_at: "2026-12-17T10:37:41.360Z"
  agent: opus-review-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/remote-host-development-guide.md
---

# Review Result

## 1. 評価結果の確認

評価結果は最新です。対象は `cli:docs/ja/specdojo/guides/remote-host-development-guide.md`、`--target` は `deliverable` です。 - `npx specdojo grade list --target deliverable --path cli:docs/ja/specdojo/guides/remote-host-development-guide.md --changed-only`: 開始時と判断直前の 2 回とも出力なし - 同じ指定の `--dependency-changed`: 開始時と判断直前の 2 回とも出力なし - 同じ指定の `--incomplete`: 出力なし（評価パイプラインは完了） - `sha256sum ../cli/docs/ja/specdojo/guides/remote-host-development-guide.md`: `a09574923a92e81b1ca48d98d989c658ad35d68cee6509aaa30077b223759984` で、サイドカーの `content_hash` と一致 grade は `verdict` が `pass`、`score` が 89、finding は blocker 0 / major 0 / minor 11 / note 1 です。

## 2. 判断根拠

- verdict は `incomplete` です。grade は `pass` ですが、サイドカーの `done_criteria` は 4 件中 0 件の充足で、DC-001 から DC-004 がすべて未充足のため、タスクは完了にできません。
- 未充足の完了条件と finding の対応は次のとおりです（対応付けは review の判断）。DC-001 は F011（文体の混在）、DC-002 は F001・F007・F008・F010、DC-003 は F006・F008・F010、DC-004 は F002 です。F009 はこれらのまとめです。
- 前段 T-DOC-GRADE-1216-DDCD の result と evidence、直す前の版との差分を読みました。直す前の版は `node_modules/specdojo` の同じ文書で、sha256 `45712e10…` は前回の採点の `content_hash` と一致します。旧 major の F005・F008・F010・F011・F017 への対応は本文に反映されています。
- 実装との照合では、構成図とコマンドはコンテナ内の tmux に統一され、`devcontainer-tmux.sh` の `docker exec ... tmux new-session` と合います。cron の起動が `postAttachCommand` だけであることは `scaffold.ts` と合い、登録・確認・復旧の手順が加わりました。Dev Container CLI の不足が警告になることは `doctor.ts` と合います。
- preset 表、親名の制約、`gh` の権限の詳細は削られましたが、参照先のコマンドリファレンスと exec 設定ガイドに同じ情報があります。決まりの意味の変更や、判断に要る情報の欠落は見つかりませんでした。ホスト側の tmux で包む構成を外したのは、旧 F011 の「推奨する配置を 1 つに決める」に沿った変更です。
- 前段の evidence では変更は対象文書 1 件だけで、適用された runner の検査はすべて成功しています。`status` は `draft` のままです。
- finding の分類は、直し漏れが F001、F002、F003、F006、F007、F008、F010、F011、F012（F009 はまとめ）、判断が要るものが F004 と F005 で、誤検出はありません。F001 は登録簿運用ガイドと exec 設定ガイド、F002 はコマンドリファレンス、F007 と F010 は `scaffold.ts` と配布テンプレート、F008 は `devcontainer-tmux.sh` を読み、指摘の根拠があることを確かめました。
- 確認できなかった範囲は次のとおりです。cli リポジトリの Git 履歴と作業ツリーの状態は、`git -C` に承認が必要なため確かめていません。完了条件ごとの未充足の理由の詳細は読めていません。worktree の `grade/criteria/` の YAML が前回の採点（2026-12-17T01:44:17Z、旧 `content_hash`）のままのためで、未充足の判定はサイドカーの `done_criteria` によります。
- 実ホストでの接続、crontab の登録、`docker start` 後の cron の復旧も確かめておらず、前段が人の確認として申し送ったままです。これらの未確認の範囲は、いずれも verdict に影響しません。

## 3. 未充足事項・改善指示

- 直し漏れ F001（DC-002）: 「なぜ常時稼働ホストが要るか」で、見張りの自動再開の対象は利用上限・負荷の時間切れ・統合先の同期待ちだけで、切断などによる中断は設定に関係なく人が再開すると書く。正本は登録簿運用ガイドの「止まった実行に手当てを打つ」。
- 直し漏れ F010（DC-002・DC-003）: 「入れ子のリモート接続でポート転送が届かない」にある、`ssh-config.sample` に `LocalForward` の行が入るという説明を直す。scaffold は配布テンプレートからポートを読み、利用者の `devcontainer.json` は読まない。`LocalForward` は常に手で追加すると書き、`appPort` の設定例を添える。
- 直し漏れ F008（DC-002・DC-003）: 「実行環境の起動に失敗する」の Dev Container CLI の確認コマンドを、本体スクリプトと同じ `"$SHELL" -lic` 経由にそろえる。`scaffold.ts` が生成する `ssh-config.sample` のコメントにも同じ確認コマンドがあり、こちらは実装側の変更になるため別の項目で扱う。
- 直し漏れ F006（DC-003）: `SPECDOJO_NODE_BIN` と `SPECDOJO_DOCKER_BIN` を書く場所を示す。例えばラッパー `~/bin/specdojo-tmux.sh` に `export` を書く方法なら、`RemoteCommand` の非対話シェルでも確実に渡る。
- 直し漏れ F007（DC-002）: 「既存の設定は上書きしません」の範囲を `.vscode/extensions.json` の既存の recommendation に限定する。`devcontainer scaffold --force` は `devcontainer.json` と `post-create.sh` を書き直すため、手の変更を先に控えるよう示す。
- 直し漏れ F002（DC-004）: 親ディレクトリのほかのファイルがコンテナから見えるという注意と、`worktree_base` が親の外を指す場合の説明は、コマンドリファレンスの `devcontainer` の章と重複する。片方を参照に置き換える。
- 直し漏れ F011（DC-001）: Docker の探索順の番号付きリストと「運用上のセキュリティ」の箇条書きを敬体にそろえる。
- 直し漏れ F003・F012（あわせて直す）: 「クライアント切断時にコンテナが停止する」の末尾にある手順のない動作確認の文は、削るか具体的な確認手順に置き換える。コマンドリファレンスの表示名は H1 の「CLIコマンドリファレンス」に合わせる。
- 判断が要る F004: 「生成した Dev Container をホストで実地確認する」は本体リポジトリの開発者だけの手順である。選択肢は (a) 本体の開発者向け文書へ移して案内だけを残す、(b) 本書に残す。
- 判断が要る F005: VS Code 拡張・整形設定と Emacs の初期設定の配置は scaffold の一般仕様である。選択肢は (a) コマンドリファレンスの `devcontainer` の章へ移し、本書を指している参照の向きも直す、(b) 本書を説明の置き場として残す。
- 別の項目で直す事項（前段からの申し送り）: quick-start-guide は Dev Container のホスト用 tmux を案内しており、本書の「ホストへの tmux の導入は要りません」と前提が異なる。また、そこでの本書の表示名「常時稼働ホストでの開発ガイド」が、H1 の「常時稼働ホスト運用ガイド」と合わない。
- 前段から引き継ぐ人の確認: Docker を使えるホストで、`ssh &lt;host&gt;-tmux` による接続、crontab の登録、`docker start` 後の cron の復旧を確かめる。
- runner の改善候補: 再開前の取り込みで worktree の評価結果サイドカーは最新になったが、`grade/criteria/` の完了条件の詳細は前回の採点のままだった。詳細も一緒に取り込むと、未充足の理由を review で読める。

## 4. approach に応じた確認

fully-guided の磨き込みは、対象成果物に行われています。rulebook・recipe・sample は `_MISSING_` で、その扱いは前段の result に記録されています。この review タスクでは成果物を変更せず、評価結果の鮮度、直す前の版との差分、実装と正本への照合だけを行いました。

## 5. decision

- verdict: incomplete
