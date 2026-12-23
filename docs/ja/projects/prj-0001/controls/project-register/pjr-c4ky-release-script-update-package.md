---
specdojo:
  id: prj-0001:pjr-c4ky-release-script-update-package
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-21T12:53:42Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-23T12:16:16Z"
  conclusion: 承認の起動までを publish.mjs に入れた。承認のやり直しは PJR-RTPW で直す。
---

# PJR-C4KY publish.mjs を流すだけで、@specdojo/update も含めて公開が進むようにする

## 1. 概要

リリースのスクリプトが @specdojo/update を扱わず、途中で利用者が別にタグ・公開・承認をして待つ必要がある。対象に加えて順番を守り、承認もスクリプトの中から呼ぶ。利用者の操作は 2FA だけにする

## 2. 入力

- indie の依頼（2026-12-21）: いつも途中で @specdojo/update を待って実行するようになっている。単純に mjs を実行するだけで進むようにしたい
- 原因: `cli:tools/release/publish.mjs` の `RELEASE_PACKAGES` に `@specdojo/update` が無い（0.19.0 で増えた package）。0.19.0（PJR-556R）と 0.19.1（PJR-ANGJ）では、specdojo の stage の承認の前に indie が別にタグを付けて公開した
- npm の承認は 2FA が要る。2FA を迂回する token では 401 になる（PJR-5KRY）。手元の npm は 11.12.1 で `stage` が無いため、`npx -y npm@^11.15.0` を使う
- `@specdojo/update` は 0.1.1 から Trusted Publishing で stage へ公開される

## 3. 完了条件

- `cli:tools/release/publish.mjs` の公開の対象に `@specdojo/update`（`packages/update/package.json`、タグ `update-v<版>`、`publish-update.yml`）を足す。ほかの任意の package と同じく、版を上げたとき（タグがまだ無いとき）だけ対象になる。
- 公開の順番を守る: `@specdojo/update` が対象のときは、その承認と npm の `latest` への反映を確かめてから、`specdojo` などほかの package の承認へ進む。specdojo の `update` が `npx @specdojo/update@latest` を呼ぶためである。順番は対象の一覧から分かる形にし、利用者が別の端末でタグを打ったり待ったりしなくてよい。
- 承認もスクリプトの中から呼ぶ: stage の ID が取れたら、package ごとに `npx -y npm@^11.15.0 stage approve <stage-id>` を端末の入出力をつないで起動し、利用者は 2FA の操作だけをすればよい。npm に login していないときは、同じ端末で login してから続けられる。2FA を迂回したり、token・OTP を引数・ログ・ファイルに残したりしない。
- 承認の起動に失敗したとき、標準入力が端末でないとき、stage の ID が取れないときは、これまでどおり承認のコマンドを表示して `latest` への反映を待つ。すでに `latest` が新しい版の package は承認を呼ばない。npmjs.com や別の端末で先に承認されたときも、続きへ進める。
- 途中で止まっても、同じコマンドで続きから再開できる。`--dry-run` は承認の予定と順番を示すだけで、何も変えない。`--yes` は段の確認だけを省き、2FA は省かない。
- 使い方の文（`--help`）と `cli:CONTRIBUTING.md` の説明を合わせる。
- テスト（`cli:tests/tools/release-publish.test.ts`）で、update が対象に入る・入らない、update の反映の後にほかの承認へ進む順番、承認の失敗と端末でない場合の動き、再開で承認を二度呼ばないこと、dry-run で承認を呼ばないことを確かめる。実際の公開・タグの push・承認・login はしない。
- skill `.agents/skills/prj-0001-release/SKILL.md` は保護された設定のため変えず、手順 9・10 の文案を対応結果に書く。`CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。
- typecheck・lint・関係する単体テストを流す。全件のテストは親の検証で確かめるので、流せないことだけを理由に incomplete にしない。

## 4. 作業内容

| No. | 作業                                                       | 担当               | 状態 | メモ                                                                       |
| --- | ---------------------------------------------------------- | ------------------ | ---- | -------------------------------------------------------------------------- |
| 1   | 公開の対象と順番、スクリプトの中からの承認を実装する       | DEV                | done | `cli:tools/release/publish.mjs`・`publish.d.mts`                           |
| 2   | テスト・`--help`・`CONTRIBUTING.md` を直す                 | DEV                | done | `cli:tests/tools/release-publish.test.ts` は 31 件が通過                   |
| 3   | 実物で確かめ、skill の文案を反映する                       | オーケストレーター | open | executor は実行できない。skill は保護された設定で、反映は indie の承認の後 |
| 4   | 次のリリースで、1 つのコマンドで最後まで進むことを確かめる | indie              | open | executor は実行できない。2FA は実際の公開でしか確かめられない              |

## 5. 対応結果

### 5.1. 実施内容

- 公開の対象に `@specdojo/update` を足した。`RELEASE_PACKAGES` の各 package に承認の組 `approvalGroup` を持たせ、update を 1、ほかを 2 とした。1 の組が npm の `latest` に反映されるまで、2 の組の承認へ進まない。
- 段 7 で、package ごとに `npx -y npm@^11.15.0 stage approve <stage-id>` を端末の入出力をつないで起動する。先に `whoami` で login を確かめ、していなければ同じ端末で `login` を起動する。2FA の入力は npm が直接受け取り、スクリプトは読まない。
- 承認の直前に `latest` を確かめ、反映済みの package は承認を呼ばない。承認・login の失敗、標準入力か標準出力が端末でない場合、stage の ID が取れない場合は、理由とコマンドを表示して反映を待つ。
- `--dry-run` は承認の順番と予定のコマンドを表示する。`--help` と `cli:CONTRIBUTING.md` も合わせた。
- 対象が 4 つになりうるため、タグの push を 3 つずつに分けた。GitHub は 1 回の push のタグが 3 つを超えると push のイベントを作らず、公開の workflow が起動しない（<https://support.circleci.com/hc/en-us/articles/360052198651-When-I-Push-4-or-More-Tags-in-a-Single-Push-No-CircleCI-Workflows-Are-Triggered> が GitHub の文書を引用している）。

### 5.2. 残る点

- 実際の `login`・`whoami`・`stage approve`・公開・タグの push は流していない。テストは外部コマンドを置き換えて確かめた。
- 承認の後、`latest` に反映される前に止めて再開すると、承認のコマンドをもう一度起動する。すでに承認済みとして失敗しても、反映を待って続きへ進む（_ASSUMPTION_: npm は承認済みの stage の ID への再承認を失敗として返す）。

### 5.3. skill の文案

`.agents/skills/prj-0001-release/SKILL.md` の手順 9・10 を次に置き換える案。

手順 9:

> 利用者が `develop` で、端末から `node tools/release/publish.mjs --version <版> --body <PR本文ファイル>` を流す（段ごとの確認は `--yes` で省略でき、途中で止まっても同じコマンドで再開できる）。スクリプトは PR 作成・必須 CI 待機（CodeQL 等の止めない扱いの確認を除く）・merge commit でのマージ・版を上げた package（`@specdojo/update` を含む）の軽量タグ作成と push・公開 workflow の完了待機・npm の承認の起動までを進める。利用者は npm の login（していないときだけ）と 2FA の操作だけを行う。`@specdojo/update` が対象のときは先に承認し、`latest` に反映されてからほかの package の承認へ進むため、別にタグを打ったり待ったりしない。承認を起動できないときはスクリプトがコマンドを表示して反映を待つので、別の端末か npmjs.com で 2FA を通して承認する（2FA を迂回する token では 401 になる）。

手順 10:

> スクリプトは npm の `latest` 反映・`provenance`・GitHub Pages の deploy 完了までを確かめて終了する。続いて npm から入れた版での導入を確かめ、リリースの todo を `register close` で close する。あわせて、`specdojo-specdojo` の依存（`devDependencies` の `specdojo`）を新しい版に上げる todo を `register add` で起票する。

手順 5 の「docs-lint に変更があれば、その版も上げる」も、「docs-lint・docs-site・update に変更があれば、その版も上げる」にする案とする。版を上げないと公開の対象に入らないためである。

### 5.4. CHANGELOG に書く事項

- なし（`tools/release/` と `CONTRIBUTING.md` は配布物に含まれない）。

### 5.5. 0.19.2 の公開での結果

- 2026-12-23 に indie が 0.19.2 の公開で流した。タグ・公開・`docs-site` と `docs-lint` の承認・反映の待ち・provenance と Pages の確かめまでは、スクリプトの中で進んだ。
- specdojo の承認は E409（npm の自動の確認が終わっていない）で失敗した。スクリプトは設計のとおり反映を待つ動きになったが、承認をやり直さないため、indie が npmjs.com で承認した。承認しなければ時間切れになっていた。やり直しは PJR-RTPW で直す。
- `@specdojo/update` は 0.19.2 の公開の対象に無かった。update を先に承認する順番は、テストでだけ確かめており、実際の公開では確かめていない。
- skill の手順 9・10 の文案は、indie の承認を得て develop に反映した。

## 6. 関連ドキュメント

- [[prj-0001:pjr-5kry-release-publish-script]]: 公開のスクリプトを作った項目。2FA を迂回する token では承認できないことの記録。
- [[prj-0001:pjr-556r-release-v0-19-0]]、[[prj-0001:pjr-angj-release-v0-19-1]]: `@specdojo/update` を別に公開したリリース。
