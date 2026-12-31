---
specdojo:
  id: prj-0001:pjr-kp46-onboarding-sync-by-default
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
  registered_at: "2026-12-31T01:14:41Z"
  completed_at: "2026-12-31T07:30:32Z"
  conclusion: 導入のときにリモートを用意して sync を有効にするのを標準とし、brief・skill・ガイドが最初の起票の前に案内するようにした。手元だけは、希望した人の例外とした。0.24.0 に入れる
  derived_from:
    - PJR-VM2S
---

# PJR-KP46 onboarding で、リモートの用意と sync の有効化を標準の進め方にする

## 1. 概要

onboarding は sync を後から相談する設定として扱っている。導入の当初にリモートのリポジトリを用意して sync を有効にする進め方を標準とし、ローカルだけの開発は希望した人だけの例外にする

## 2. 入力

- 利用者の方針（2026-12-31）: sync は積極的に使うように誘導する。非公開のプロジェクトなら private、公開のプロジェクトなら public のリポジトリを作って sync を有効にし、どうしてもローカルだけで開発したい場合は有効にしない
- 0.23.2 の onboarding の skill は、sync を「チームで同期するなら相談する」設定として、段階 3 の後に置いている
- 利用リポジトリの 1 つで、4 つの project を作った後に sync を有効にした（2026-12-31）。4 つの develop の設定を直し、main と develop を push してから、専用ブランチを作る必要があった
- 配布の権限設定では、オーケストレーターはリポジトリの作成と main の push を行えない
- PJR-VM2S は、試しの条件を満たしたら sync を既定にする案を別項目で起票するとしていた

## 3. 完了条件

- onboarding の skill が、リモートのリポジトリの用意と `sync` の有効化を標準の進め方として案内する。ローカルだけの開発は、利用者が希望したときだけの例外として扱う。
- 公開するかを 1 問で聞き、公開なら public、非公開なら private のリポジトリを案内する。迷うときは private を勧める。
- public を選んだ利用者には、`sync` を有効にする前に、登録簿の内容（課題・リスク・判断の経緯・担当者名など）が起票のたびに公開されること、後で非公開にしても取り消しきれないことを伝える。登録簿を private の別リポジトリに分ける方法も示す。
- リポジトリの作成と `main` の push は利用者の操作として、手順を示して終わるのを待つ。`main` を最初に push する。
- 統合ブランチの push、`sync` の有効化、専用ブランチの作成が、最初の項目の起票より前に終わる順番になっている。
- ローカルだけを選んだ場合と、リモートをすぐに用意できない場合は、`sync` を無効のまま最初の起票まで進める。後から有効にする手順を案内する。
- 運用ガイドと設定リファレンスで、`sync` の位置づけが「任意」から「標準」に改まっている。
- 空のリモートから最初の起票までと、ローカルだけの場合の 2 通りを通しで流し、どちらも途中で止まらないことを確かめている。

オーケストレーターが決めた進め方（2026-12-31。利用者の方針を満たす範囲で、既存の利用者に影響が小さいものを選んだ）:

- `sync.enabled` の既定値（`false`）は変えない。リモートの無い環境で記帳が止まるのを防ぐためである。標準にするのは、案内の順番と文書の位置づけで行う。
- 設定に `sync` のキーが無い状態を「まだ決めていない」、`"sync": { "enabled": false }` と書いてある状態を「手元だけを選んだ」と読む。新しい設定のキーは足さない。
- `orchestrator brief` の段階の番号（0〜3）と `version` は変えない。段階 2（登録簿が空）の `next` で、起票より先に準備を案内する。

実装の条件:

- 段階 2 で `sync` のキーが無いとき、`brief` の `next` が、リモートの用意と `sync` を使うかを決めるよう案内する。
- 段階 2 で `sync.enabled` が `true` なのに、専用ブランチがリモートの追跡にも手元にも無いとき、`next` が `register branch-push` を案内する。リモートの登録が無いときは、先にその登録を案内する。
- 段階 2 で `sync.enabled` が `false` と書いてあるときは、今までどおり最初の起票を案内する。
- 段階 3 の project には、`sync` が無いことの注意を出さない。既存の利用者の画面を増やさないためである。
- `brief` は通信しない。手元にある情報だけで判定し、ファイルとブランチを変えない。
- skill の正本 `cli:templates/agent-skills/specdojo-onboarding/SKILL.md` を直す。同じ中身の写し `cli:.agents/skills/specdojo-onboarding/SKILL.md` は保護された設定のため、executor は変えず、統合の後にオーケストレーターが写す。写しとの一致を見る検査があれば、報告の `handoff` に書く。
- ガイドと設定リファレンスは、日本語版と英語版の両方を直す。
- 上の 3 通りと段階 3 の `brief` の単体テストがある。
- 「2 通りを通しで流す」確かめは、統合の後にオーケストレーターが、手元の bare リポジトリをリモートに見立てて行う。executor は行わない。
- 全件のテストは親の検証で確かめる。executor が流していないコマンドは、報告の `validations` に載せない。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業                                                                        | 担当 | 状態 | メモ                                                                                                             |
| --- | --------------------------------------------------------------------------- | ---- | ---- | ---------------------------------------------------------------------------------------------------------------- |
| 1   | onboarding の skill に、公開の質問・リモートの用意・sync の有効化を入れる   | DEV  | done | 文案は対応結果に書いた。正本が保護された設定のため executor は反映できず、オーケストレーターが承認を得て反映する |
| 2   | `orchestrator brief` の段階の判定に、リモートと sync の準備を加えるか決める | DEV  | done | 段階は増やさず、段階 2 の次の一手で案内する形で実装した                                                          |
| 3   | 設定の既定値（`enabled: false`）を変えるか、案内だけで有効にするか決める    | DEV  | done | 既定値は変えず、案内だけで有効にする                                                                             |
| 4   | 運用ガイドと設定リファレンスの位置づけを改める                              | DEV  | done | 日英とも直した。食い違うブランチ運用標準なども合わせた                                                           |
| 5   | 2 通りの導入を通しで流して確かめる                                          | DEV  | done | 完了条件により executor は行わない。skill の反映と統合の後に、オーケストレーターが行う                           |

## 5. 対応結果

### 5.1. 実施内容

- `cli:src/orchestrator/brief.ts`: 段階 2 で登録簿を作ってあるとき、起票より先に `sync` の準備を案内する。判定は通信せず、設定・登録済みのリモート・手元の ref だけで行う。`sync` の事実は登録簿が空のときだけ集めるため、段階 3 の表示は変わらない。段階の番号・`version`・schema・設定の既定値は変えていない。
- テスト: 段階 2 の 3 通りと段階 3 の単体テスト、手元の ref を読む結合テストを足した。導入の結合テストは、手元だけと決めてから起票する流れに合わせた。
- 登録簿運用ガイドと設定リファレンス（日英）: `sync` を標準とし、導入の順番、public の注意、登録簿を private に分ける方法、後から有効にする手順を書いた。
- Git ブランチ運用標準・ブランチワークフローガイド・クイックスタートガイド・オーケストレーターのコマンドリファレンス・skill リファレンス（日英）: 上と食い違う記述と、`brief`・skill の説明を合わせた。英語版は翻訳元のハッシュも更新した。

判断したこと:

- `project_register_path` が無いときと登録簿が未作成のときは、今までどおり、その設定と `register scaffold` を先に案内する。`branch-push` は登録簿のパスが無いと動かず、専用ブランチは統合ブランチから分けるためである。
- `sync` のキーがあっても `enabled` が書かれていないときは、「まだ決めていない」と扱う。
- 専用ブランチの有無は、最初の起票の記帳先になる register のブランチで見る。

### 5.2. skill の文案（保護された設定）

完了条件は `templates/agent-skills/` を正本としているが、`cli:tools/validate-orchestrator-sync.mjs` では `cli:.agents/skills/specdojo-onboarding/SKILL.md` が正本で、`templates/` は commit の hook（`orchestrator-sync`）が作り直す写しである。写しだけを直すと commit のときに消えるため、どちらも変えていない。**skill に関する完了条件は、次の文案を反映するまで満たさない。**

反映の手順: 利用者の承認を得て正本を直し、`cli` で `npm run orchestrator:sync` を流して写しを作り直し、`npm run lint:orchestrator-sync` で一致を確かめる。

1. frontmatter の `description` を次に置き換える。

   ```yaml
   description: orchestrator brief の段階 0〜2 に合わせ、project の作成、統合ブランチの準備、リモートと同期の準備、最初の起票を 1 問ずつ案内する。段階 3 では注意の扱いを本文へ返し、必要になった設定だけを補う。 Use to set up SpecDojo in a repository (orchestrator brief stages 0 to 2). Guides the user one question at a time through creating the project, preparing the integration branch, preparing a remote and enabling sync, and filing the first register item, and adds missing settings later when they are needed.
   ```

2. 「段階 2: 最初の項目を起票する」の章を、次の章に置き換える。

   ```markdown
   ## 段階 2: リモートと同期を用意し、最初の項目を起票する

   設定が作った登録簿を使い、未作成の場合だけ `npx specdojo register scaffold --project <project-id>` を提案し、できたファイルを統合ブランチへ commit する。

   ### リモートと同期を用意する

   リモートのリポジトリを用意し、最初の起票の前に `sync` を有効にするのを標準とする。`brief` の `next` が起票（`register add`）を案内しているときは、準備が済んでいるか、手元だけと決めてあるので、次の「最初の項目を起票する」へ進む。途中まで済んでいれば、残りの手順だけを行う。

   1. この project の内容を公開するかを 1 問で聞く。公開なら public、非公開なら private のリポジトリを案内し、迷うときは private を勧める。リモートが登録済みのときも、そのリポジトリが public か private かを確かめる。手元だけで開発したいと利用者が言ったときと、リモートをすぐに用意できないときは、「手元だけで始める」へ進む。手元だけの選択肢を、こちらから並べて勧めない。
   2. public のときは、`sync` を有効にする前に次を伝え、それでよいかを確かめる。登録簿の内容（課題・リスク・判断の経緯・担当者名など）が、起票のたびに公開されること。後で非公開にしても、公開した間に写された内容は取り消しきれないこと。登録簿を公開したくなければ、project を private のプロジェクトリポジトリに置き、公開するプロダクトのリポジトリを `repos` でつなぐ方法があること。
   3. リポジトリの作成と `main` の push は利用者の操作である。次を示し、終わったと返るまで待つ。README などを入れない空のリポジトリを作る。`git remote add origin <url>` で登録する。`git push -u origin main` で `main` を最初に送る（最初に送ったブランチが既定のブランチになるホスティングサービスがあるため）。済んでいる操作は省く。`main` が無いリポジトリでは、統合ブランチを最初に送ることと、既定のブランチがそれになることを伝える。`--protect-main` の hook が `main` の push を拒むときは、最初の 1 回だけ `LEFTHOOK=0 git push -u origin main` で送るよう利用者に案内する。
   4. 統合ブランチにいることを確かめ、`.specdojo/specdojo.config.json` の `projects.<project-id>` に `"sync": { "enabled": true }` を足す差分を示し、承認後に書いて commit する。リモートの名前が `origin` でなければ `"remote"` も書く。
   5. 本文の Git 方針に従い、`push-range` で範囲を示して承認を得てから、`guarded-push` で統合ブランチを送る。専用ブランチはリモートの統合ブランチから作られるため、この順を変えない。統合ブランチが保護されているなど直接送れないときは、利用者に取り込みを頼んで待つ。
   6. `npx specdojo register branch-push --project <project-id> --dry-run` で作るブランチを示し、承認後に `--dry-run` を外す。

   途中で止まったときは、原因を示して直してから同じ手順を続ける。すぐに直せなければ「手元だけで始める」へ切り替えてよいかを聞く。

   ### 手元だけで始める

   統合ブランチの設定の `projects.<project-id>` に `"sync": { "enabled": false }` を書く差分を示し、承認後に書いて commit し、最初の起票へ進む。後から有効にできること、その手順は `docs/ja/specdojo/guides/register-operation-guide.md` の「同期を導入する」にあることを伝える。リモートを用意できなかっただけのときは、用意できたら知らせてもらい、上の手順で有効にする。

   ### 最初の項目を起票する

   利用者が解決したい課題は `issue`、決めたいことは `decision`、やることは `todo` として、最初の 1 件を提案する。

   本文の「登録簿（register）の使い方」に従い、タイトル・説明・種類・優先度・担当・期限を会話から読み、足りない値だけを聞く。承認後に `npx specdojo register add --project <project-id> --type <type> --title "<title>" --description "<description>" --topic <topic> --by specdojo-orchestrator --commit` で起票する。合意した優先度・担当・期限も渡し、個票の入力・完了条件・作業内容を整える。catalog や schedule の設定を最初の起票の前提にしない。

   `sync` が有効なときは、起票が専用ブランチに入り、今の作業ツリーにはまだ無い。`npx specdojo register branch-merge --project <project-id>` で取り込んでから `brief` を読み直す。取り込む前の `brief` は段階 2 のままなので、同じ項目を重ねて起票しない。
   ```

3. 「必要になった設定を足す」の箇条書きのうち、`catalog_path` で始まる文を次に置き換える。

   ```markdown
   - 成果物が定まったら `catalog_path` と `catalog scaffold`、別 project へ起票するなら `external_projects` を相談する。
   - 手元だけで始めた project でリモートを使えるようになったら、`docs/ja/specdojo/guides/register-operation-guide.md` の「同期を導入する」に従って `sync` を有効にする。
   ```

### 5.3. 検証

- executor は、変えたファイルの Prettier、`cli` の `check:src-imports`、`catalog validate` を流した。`brief` の動きは手元で実行しておらず、型検査・lint・単体テスト・結合テストとともに親の検証で確かめる。
- 写しとの一致を見る検査は `cli` の `npm run lint:orchestrator-sync` である。この変更では正本も写しも変えていないため、一致は変わらない。

### 5.4. CHANGELOG に書く事項

- 変更: `orchestrator brief` は、登録簿が空で `sync` の設定が無い project に、最初の起票より先に、リモートの用意と `sync` を使うかを決めるよう案内します。`sync` が有効で準備が済んでいないときは、リモートの登録か `register branch-push` を案内します。項目のある project の表示と、`sync.enabled` の既定値（`false`）は変わりません（PJR-KP46）。
- 変更: 導入のときにリモートのリポジトリを用意して `sync` を有効にするのを標準の進め方とし、登録簿運用ガイド・設定リファレンス・Git ブランチ運用標準・クイックスタートガイドを改めました。手元だけで開発する project は `"sync": { "enabled": false }` と書きます（PJR-KP46）。
- 変更: 配布する skill `specdojo-onboarding` が、公開するかを聞き、リモートの用意と `sync` の有効化を最初の起票の前に案内します（PJR-KP46。skill の文案を反映した版で書く）。

### 5.5. 残ること

- skill の文案の反映（作業 1）。
- 空のリモートから始める場合と手元だけの場合の、通しの確かめ（作業 5）。`sync` が有効な場合は、起票の後に `register branch-merge` を流すまで `brief` が段階 2 のままになる点も見る。

### 5.6. オーケストレーターの確かめ（2026-12-31）

`cli` の `feature/onboarding-sync-default`（`f62e7b7e`）で確かめた。親の検証はすべて通っている。

- 差分を読み、段階の番号・`version`・既定値が変わらず、段階 3 に案内が増えないことを確かめた。
- 組み立てたパッケージを一時のリポジトリに入れて流した。手元だけの場合は、導入から最初の起票まで通り、`brief` が段階 3 になった。
- リモートがある場合は、`sync` の決定、リモートの登録、`register branch-push` の順に、`brief` の案内が進むことを確かめた。送信から先は、オーケストレーターの設定が `git push` を禁じているため流していない。利用者が `tmp/orchestrator/v0240/kp46-remote-check.sh` で確かめる。
- 完了条件の「skill の正本は `templates/agent-skills/`」は誤りで、正本は `cli:.agents/skills/` である。executor の判断が正しい。文案は、保護された設定のため利用者の承認の後に反映する。
- 残り: skill の反映、送信から先の確かめ、`develop` への取り込み。

### 5.7. 反映と取り込み（2026-12-31）

- skill の文案は indie の承認を得て反映した（`cli` の `422446c1`）。写しとの一致の検査と、skill のテストが通った。
- 送信から先の確かめは、indie が一時のリポジトリで流し、最後まで通った。
- `cli` の `develop` に取り込んだ（`095184e3`）。関係するテスト 124 件が通った。GitHub への送信は別に承認を得る。0.24.0 に入れる。

## 6. 関連ドキュメント

- [[prj-0001:pjr-vm2s-register-branch-migration-trial|PJR-VM2S]]
- [[specdojo:register-operation-guide|登録簿運用ガイド]]
- [[specdojo:specdojo-config-reference|SpecDojo設定リファレンス]]
- [[specdojo:git-branching-standard|Git ブランチ運用標準]]
