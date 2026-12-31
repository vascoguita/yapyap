# Changelog

## [1.1.0](https://github.com/vascoguita/yapyap/compare/v1.0.0...v1.1.0) (2026-12-31)


### Features

* **packaging:** host a Flatpak repository on packages.guita.org ([e378ab4](https://github.com/vascoguita/yapyap/commit/e378ab49f291cc80331e4abeab57e42d07a06838)), refs [#866](https://github.com/vascoguita/yapyap/issues/866)
* **packaging:** host a Flatpak repository on packages.guita.org ([#867](https://github.com/vascoguita/yapyap/issues/867)) ([8891974](https://github.com/vascoguita/yapyap/commit/8891974840c6f9f2de28a23913ad8806961203c0))


### Bug Fixes

* **deps:** move glob past its advisory ([b60bf34](https://github.com/vascoguita/yapyap/commit/b60bf34f791580a5afae6950fc7e6c317c86a5d4)), refs [#886](https://github.com/vascoguita/yapyap/issues/886)
* **deps:** move glob past its advisory ([#887](https://github.com/vascoguita/yapyap/issues/887)) ([f2118a7](https://github.com/vascoguita/yapyap/commit/f2118a7b3c0aa003e9532c776b39fee9c2cac2d4))
* **deps:** move js-yaml and ws past their advisories ([206e751](https://github.com/vascoguita/yapyap/commit/206e751abf2c3c399c662acc5bc51c7a03ddb233)), refs [#884](https://github.com/vascoguita/yapyap/issues/884)
* **deps:** move js-yaml and ws past their advisories ([#885](https://github.com/vascoguita/yapyap/issues/885)) ([849c164](https://github.com/vascoguita/yapyap/commit/849c164a6ad8cb13756503dcaff8b181c31a6c8f))
* **deps:** move semver past its range parsing advisory ([1d9b090](https://github.com/vascoguita/yapyap/commit/1d9b0904357226269194b530954bbec05a1fac7f)), refs [#873](https://github.com/vascoguita/yapyap/issues/873)
* **deps:** move semver past its range parsing advisory ([#874](https://github.com/vascoguita/yapyap/issues/874)) ([8577e0c](https://github.com/vascoguita/yapyap/commit/8577e0ca26e0972bb3217bcb2e398afae1f45103))
* **docs:** refresh the download links once a release is published ([7bedd09](https://github.com/vascoguita/yapyap/commit/7bedd090add7a86621b4f012eeeb2422b91179d5)), refs [#859](https://github.com/vascoguita/yapyap/issues/859)
* **docs:** refresh the download links once a release is published ([#860](https://github.com/vascoguita/yapyap/issues/860)) ([7143d44](https://github.com/vascoguita/yapyap/commit/7143d448cf230498fc1314d9ab8136d4a30b4daf))
* keep keys and passwords in the Flatpak ([e36cbe7](https://github.com/vascoguita/yapyap/commit/e36cbe79d1763bc2c70782673f16d4c76d255f49)), refs [#878](https://github.com/vascoguita/yapyap/issues/878)
* keep keys and passwords in the Flatpak ([#879](https://github.com/vascoguita/yapyap/issues/879)) ([67781bd](https://github.com/vascoguita/yapyap/commit/67781bd002dfd76ed37c1f8010f3e3c842da32a8))
* **packaging:** show the tray icon in the Flatpak ([310c4df](https://github.com/vascoguita/yapyap/commit/310c4df80632758394116edab53b36f1b8dc715d)), refs [#880](https://github.com/vascoguita/yapyap/issues/880)
* **packaging:** show the tray icon in the Flatpak ([#881](https://github.com/vascoguita/yapyap/issues/881)) ([c653306](https://github.com/vascoguita/yapyap/commit/c653306e1fc0aeacd85eb9d7acbfeecea8252a60))

## [1.0.0](https://github.com/vascoguita/yapyap/compare/v0.3.3...v1.0.0) (2026-12-10)


### Features

* **updates:** install only updates whose release signed their checksum ([#845](https://github.com/vascoguita/yapyap/issues/845)) ([f10cb69](https://github.com/vascoguita/yapyap/commit/f10cb69273928bf5a58b6ab99c909aa06fb0338f)), closes [#822](https://github.com/vascoguita/yapyap/issues/822)


### Bug Fixes

* **accounts:** forget a removed account's assistant chats and tokens ([#840](https://github.com/vascoguita/yapyap/issues/840)) ([622a8d7](https://github.com/vascoguita/yapyap/commit/622a8d7b1eca423d9bf7f01c31209e336ca5bffd)), closes [#825](https://github.com/vascoguita/yapyap/issues/825)
* **adapter:** open a chat by pressing its row's cell, as WhatsApp listens ([#849](https://github.com/vascoguita/yapyap/issues/849)) ([fc39868](https://github.com/vascoguita/yapyap/commit/fc39868cfd2acd2f8de509f4f076566ebfc91a2b)), closes [#848](https://github.com/vascoguita/yapyap/issues/848), [#829](https://github.com/vascoguita/yapyap/issues/829)
* **agents:** refuse look-alike chats and send only by number ([#835](https://github.com/vascoguita/yapyap/issues/835)) ([aece6ab](https://github.com/vascoguita/yapyap/commit/aece6ab60cdbe9855fe456ad692d035b694ecf77)), closes [#820](https://github.com/vascoguita/yapyap/issues/820)
* **app:** end listeners and guards with what they serve ([#841](https://github.com/vascoguita/yapyap/issues/841)) ([4cc65c6](https://github.com/vascoguita/yapyap/commit/4cc65c663b6cc25abeaff7ebcb0b43064235a241)), closes [#824](https://github.com/vascoguita/yapyap/issues/824)
* **app:** start past locked folders and keep probes from piling up ([#842](https://github.com/vascoguita/yapyap/issues/842)) ([d2c6587](https://github.com/vascoguita/yapyap/commit/d2c6587affe863b0988bf87b93131c4bda0b857e)), closes [#826](https://github.com/vascoguita/yapyap/issues/826)
* **downloads:** poll slowly while nothing downloads, and size in the catalog's units ([c425689](https://github.com/vascoguita/yapyap/commit/c4256898f5f90d9f05aaa7d18ac4d46ec8aaaa0c)), closes [#832](https://github.com/vascoguita/yapyap/issues/832)
* **renderer:** show failures and keep unsaved edits in chrome windows ([#844](https://github.com/vascoguita/yapyap/issues/844)) ([95ee412](https://github.com/vascoguita/yapyap/commit/95ee41282adbc48c0454e31986a65474e97f28a0)), closes [#827](https://github.com/vascoguita/yapyap/issues/827)
* **security:** give each chrome page only its own API ([#839](https://github.com/vascoguita/yapyap/issues/839)) ([e5fe944](https://github.com/vascoguita/yapyap/commit/e5fe9443e9b520469286b275236f8e6246963daf)), closes [#828](https://github.com/vascoguita/yapyap/issues/828)
* **security:** harden the lockout, links, avatars, switches and files ([#837](https://github.com/vascoguita/yapyap/issues/837)) ([2dbc479](https://github.com/vascoguita/yapyap/commit/2dbc479a64a3cd2e75317852dfc53716b6818a0f)), closes [#823](https://github.com/vascoguita/yapyap/issues/823)
* **settings:** keep the proxy and downloads folder out of imports ([#836](https://github.com/vascoguita/yapyap/issues/836)) ([8bfa193](https://github.com/vascoguita/yapyap/commit/8bfa1934f8da03b5d298162ed491cdc17ac51dc4)), closes [#821](https://github.com/vascoguita/yapyap/issues/821)


### Miscellaneous

* release 1.0.0 ([dcd5dec](https://github.com/vascoguita/yapyap/commit/dcd5decb2850f26ac1b14f6cc7a336e4292aeb50)), closes [#118](https://github.com/vascoguita/yapyap/issues/118)

## [0.3.3](https://github.com/vascoguita/yapyap/compare/v0.3.2...v0.3.3) (2026-12-08)


### Features

* **headless:** run with no display, and link accounts from the terminal ([#780](https://github.com/vascoguita/yapyap/issues/780)) ([ae15a94](https://github.com/vascoguita/yapyap/commit/ae15a9464338a7ff8440bed91e02ba10dc0a8d5d)), closes [#587](https://github.com/vascoguita/yapyap/issues/587)
* **hints:** tip once about spelling and blurring where they apply ([ed26d13](https://github.com/vascoguita/yapyap/commit/ed26d13391bd725cfb2312c3d0e8c9bf38d565ea)), closes [#706](https://github.com/vascoguita/yapyap/issues/706)
* **settings:** close to the tray and check spelling by default where safe ([a6108c1](https://github.com/vascoguita/yapyap/commit/a6108c1a1c79559345bb581b5bf658b9ebfd4293)), closes [#706](https://github.com/vascoguita/yapyap/issues/706)
* **settings:** discoverable defaults and one-time tips ([#779](https://github.com/vascoguita/yapyap/issues/779)) ([c7d1119](https://github.com/vascoguita/yapyap/commit/c7d11192645a7939747ffb6c32e9803d2d9a00b0))
* **tray:** say once that YapYap is still running when closed to the tray ([aafcb6f](https://github.com/vascoguita/yapyap/commit/aafcb6f863b60ca743750b661bedac6ed12741d6))


### Bug Fixes

* **accounts:** read a missing profile photo again within a second ([#788](https://github.com/vascoguita/yapyap/issues/788)) ([0e38354](https://github.com/vascoguita/yapyap/commit/0e38354bf572437971ac0ef9a11a1a8ade64a8d0)), closes [#787](https://github.com/vascoguita/yapyap/issues/787)
* **ci:** pass secrets to the workflows that beta and release runs call ([#818](https://github.com/vascoguita/yapyap/issues/818)) ([e2d7699](https://github.com/vascoguita/yapyap/commit/e2d769958a0254e9b94af642a1f0374fb27355c0)), closes [#817](https://github.com/vascoguita/yapyap/issues/817)
* **deps:** move tar to 8.0.4 and ws to 8.23.1 ([#777](https://github.com/vascoguita/yapyap/issues/777)) ([5fcb684](https://github.com/vascoguita/yapyap/commit/5fcb6849310bd82b35f15abffbec06b8025c5ec7)), closes [#776](https://github.com/vascoguita/yapyap/issues/776)
* **headless:** keep a window last left maximized out of sight ([57d1679](https://github.com/vascoguita/yapyap/commit/57d1679936fbfb14720f7d21fe431a70e03b8938)), closes [#587](https://github.com/vascoguita/yapyap/issues/587)
* **headless:** keep the welcome for the first desktop launch ([224e76b](https://github.com/vascoguita/yapyap/commit/224e76b0e9c95fb1ea481d2f409bcbb16a8a7052)), closes [#587](https://github.com/vascoguita/yapyap/issues/587)
* **headless:** leave out the assistant bar, and wait for each pairing check ([bd9d962](https://github.com/vascoguita/yapyap/commit/bd9d9627a78ef3f8938c4a3573258b7f6c926473)), closes [#587](https://github.com/vascoguita/yapyap/issues/587)
* **headless:** print startup notices, and keep the GPU off Linux alone ([6396944](https://github.com/vascoguita/yapyap/commit/6396944f785c31a50cfb1562959ce3741ba3e4e0)), closes [#587](https://github.com/vascoguita/yapyap/issues/587)
* **headless:** read the login code from its own left and top edges ([84136b3](https://github.com/vascoguita/yapyap/commit/84136b354a1c513a44630c809acf74521d5f61f0)), closes [#587](https://github.com/vascoguita/yapyap/issues/587)
* **headless:** say when an account is linked, terminal or not ([b5a80fc](https://github.com/vascoguita/yapyap/commit/b5a80fc603d9630a2b0730bb721dc5fdcb5d2304)), closes [#587](https://github.com/vascoguita/yapyap/issues/587)
* **permissions:** say the media dialog remembers only Allow ([#786](https://github.com/vascoguita/yapyap/issues/786)) ([1234965](https://github.com/vascoguita/yapyap/commit/123496593b65b82e3b385517a36c278da08a8ba8)), closes [#785](https://github.com/vascoguita/yapyap/issues/785)
* **settings:** pass the default changes on macOS and Windows CI ([99f0b7e](https://github.com/vascoguita/yapyap/commit/99f0b7e80474a90aab9552c92f5451a7145c6d0a))
* **tray:** let YapYap live in the macOS menu bar alone ([#772](https://github.com/vascoguita/yapyap/issues/772)) ([a3d7536](https://github.com/vascoguita/yapyap/commit/a3d7536fde356d34fd7c76b1480a4273fe30e640)), closes [#708](https://github.com/vascoguita/yapyap/issues/708)
* **welcome:** say once that dictionaries come from Google ([8482d05](https://github.com/vascoguita/yapyap/commit/8482d05a01c9df100ae71a098f958e66ee9809d5))

## [0.3.2](https://github.com/vascoguita/yapyap/compare/v0.3.1...v0.3.2) (2026-11-25)


### Features

* **assistant:** float the suggestions above WhatsApp's message box ([#744](https://github.com/vascoguita/yapyap/issues/744)) ([6f54cbc](https://github.com/vascoguita/yapyap/commit/6f54cbcc55bd03794ae483d196ae983175234c5c)), closes [#743](https://github.com/vascoguita/yapyap/issues/743)
* **assistant:** keep the summary in the order things were said ([985c980](https://github.com/vascoguita/yapyap/commit/985c980622a429d3f8c6ab32e0151eb0645f1857))
* **assistant:** keep the summary short enough to read without scrolling ([c236428](https://github.com/vascoguita/yapyap/commit/c236428ab895946a4260b6da6cee71c04f08e5b6))
* **assistant:** let Auto pick the provider's best model for writing ([#732](https://github.com/vascoguita/yapyap/issues/732)) ([9193ce5](https://github.com/vascoguita/yapyap/commit/9193ce55199e77ae3f7e6f05b32201233bd73e19)), closes [#702](https://github.com/vascoguita/yapyap/issues/702)
* **assistant:** make the reply suggestions part of the message box ([#765](https://github.com/vascoguita/yapyap/issues/765)) ([28af5b0](https://github.com/vascoguita/yapyap/commit/28af5b0f52abffb314e3b8265c67fcb6dffdfa5e)), closes [#764](https://github.com/vascoguita/yapyap/issues/764)
* **assistant:** say why no suggestions came, instead of showing nothing ([76f5ddd](https://github.com/vascoguita/yapyap/commit/76f5dddb6b3cd1b47a86419210f83a6e0afb2992))
* **assistant:** set the summary threshold and messages read with steppers, in one group ([#767](https://github.com/vascoguita/yapyap/issues/767)) ([2985e89](https://github.com/vascoguita/yapyap/commit/2985e89b3f7eea881b61f01a9dec5eff97f69d21)), closes [#766](https://github.com/vascoguita/yapyap/issues/766)
* **assistant:** show the provider section before In chats in Settings ([c7c6bd0](https://github.com/vascoguita/yapyap/commit/c7c6bd053f4830330e760120b015e69eb2519346)), closes [#766](https://github.com/vascoguita/yapyap/issues/766)
* **assistant:** suggest replies to the message the user replies to ([#746](https://github.com/vascoguita/yapyap/issues/746)) ([b510cf0](https://github.com/vascoguita/yapyap/commit/b510cf0b2517df7bdc1da5292008c53032264967)), closes [#740](https://github.com/vascoguita/yapyap/issues/740)
* **assistant:** summarize a chat's unread messages ([#752](https://github.com/vascoguita/yapyap/issues/752)) ([92c3f73](https://github.com/vascoguita/yapyap/commit/92c3f73f8288b10c05548e2c02ec79821dd1b1f7)), closes [#705](https://github.com/vascoguita/yapyap/issues/705)
* **assistant:** summarize unread messages as one plain list, what needs the user first ([38749a6](https://github.com/vascoguita/yapyap/commit/38749a667acabaad49d331d37a81f725e5d19692))
* **assistant:** summarize unread messages on their own, in a box at the chat's top ([b6aa19f](https://github.com/vascoguita/yapyap/commit/b6aa19f4aade30a620a3bf328488f12462d31d03))
* **assistant:** wrap the suggestions, fold them away, and show them being written ([#735](https://github.com/vascoguita/yapyap/issues/735)) ([d3c2a1b](https://github.com/vascoguita/yapyap/commit/d3c2a1b7c1432c672c26bb627a328da056c7ab4d)), closes [#729](https://github.com/vascoguita/yapyap/issues/729), [#709](https://github.com/vascoguita/yapyap/issues/709), [#703](https://github.com/vascoguita/yapyap/issues/703)
* one working look for dictionary downloads, suggestions and rewrites ([#742](https://github.com/vascoguita/yapyap/issues/742)) ([7c1fc55](https://github.com/vascoguita/yapyap/commit/7c1fc5519ae87e3318ae97a9d0b925f41957b7a6)), closes [#741](https://github.com/vascoguita/yapyap/issues/741)
* **settings:** move custom code into Settings and tidy the menus ([#747](https://github.com/vascoguita/yapyap/issues/747)) ([dfc5626](https://github.com/vascoguita/yapyap/commit/dfc56261a9cc368174beacd207d4fec3bcb2fe86)), closes [#710](https://github.com/vascoguita/yapyap/issues/710)
* **spelling:** show each dictionary's download, where they stay, and remove unused ones ([#736](https://github.com/vascoguita/yapyap/issues/736)) ([4d996d0](https://github.com/vascoguita/yapyap/commit/4d996d02604535a13bd2c5d10fc471e8bc33e936)), closes [#704](https://github.com/vascoguita/yapyap/issues/704)


### Bug Fixes

* **assistant:** draw the suggestions above the quote without shrinking the chat ([9261eee](https://github.com/vascoguita/yapyap/commit/9261eeec3acacd59c381ca3acbc591dcf3f79f96))
* **assistant:** follow WhatsApp frame by frame as a quote closes ([3255f07](https://github.com/vascoguita/yapyap/commit/3255f07d1b50386c0d51b85860ddb22a23cbe5c7))
* **assistant:** grow the message box itself to hold the tray ([9b1c187](https://github.com/vascoguita/yapyap/commit/9b1c1877267efb0e265288fa0096268745963c0d))
* **assistant:** join the box again at once as the user closes a quote ([d0dc0e2](https://github.com/vascoguita/yapyap/commit/d0dc0e227369d57ee288cd74ac957f1dc67dbe04))
* **assistant:** join the message box of a chat that just opened at once ([0a97d7a](https://github.com/vascoguita/yapyap/commit/0a97d7aed400443f783cf63db77fbcb9a98b7d20))
* **assistant:** keep a reopened chat at its end as the suggestions come back ([0430ffa](https://github.com/vascoguita/yapyap/commit/0430ffaa1297ad597118bf4e5ea625bee6ae4454))
* **assistant:** keep the fold arrow in one place, over the box's last button ([a00f267](https://github.com/vascoguita/yapyap/commit/a00f2677303477caf89e5d4792670f948b77962a))
* **assistant:** keep the last messages clear of the floating suggestions ([71b2827](https://github.com/vascoguita/yapyap/commit/71b2827ae2d645a54a768dca09a1ae9d25ff21bd))
* **assistant:** keep the suggestions through a rewrite and its Undo ([58ee085](https://github.com/vascoguita/yapyap/commit/58ee085da618eba5a57c092b49104971442d03fa))
* **assistant:** keep the summary offer while WhatsApp draws the chat ([2caef1b](https://github.com/vascoguita/yapyap/commit/2caef1b70e5bd0ea31c1bfa149c881e20e308e8d))
* **assistant:** leave no frame of the closing quote over the tray ([dc58323](https://github.com/vascoguita/yapyap/commit/dc5832337c06bf2596f93f9629a107c8266c76a6))
* **assistant:** leave no hairline between the quote and the tray ([5321e99](https://github.com/vascoguita/yapyap/commit/5321e990e4bd9e3729936636427710271d1f7f2b))
* **assistant:** lift the suggestions above the quote being replied to ([7153ae7](https://github.com/vascoguita/yapyap/commit/7153ae7b3f23b7dd94351fefe35e141893ecc4b0))
* **assistant:** make room for the suggestions again in a chat opened again ([8fc67bc](https://github.com/vascoguita/yapyap/commit/8fc67bc08509e8c0e49489263e6d914f9168adf8))
* **assistant:** name non-contacts by their ~name, and keep numbers out of quotes ([#763](https://github.com/vascoguita/yapyap/issues/763)) ([287ef3c](https://github.com/vascoguita/yapyap/commit/287ef3c29fd72d324ef110430550fb5f7e40fc51)), closes [#761](https://github.com/vascoguita/yapyap/issues/761)
* **assistant:** name the open chat one way everywhere, and keep the blank chips up ([5b044a1](https://github.com/vascoguita/yapyap/commit/5b044a16f99f2a942b700d56373f640e2cbaa262))
* **assistant:** put in a suggestion shown again in a chat opened again ([0961d03](https://github.com/vascoguita/yapyap/commit/0961d03feaffc345916a431c65fc18a82231161a))
* **assistant:** see the unread badge of a chat clicked from another window ([3b5f4a8](https://github.com/vascoguita/yapyap/commit/3b5f4a81c2a80db8637d68ad94579d50a70ccee4))
* **assistant:** show suggestions only in the chat they were made for ([#731](https://github.com/vascoguita/yapyap/issues/731)) ([f231b99](https://github.com/vascoguita/yapyap/commit/f231b997647c2a3bc00121ea9d191b8d001b5bc0)), closes [#730](https://github.com/vascoguita/yapyap/issues/730)
* **assistant:** show the rewrite menu over the suggestions tray ([#771](https://github.com/vascoguita/yapyap/issues/771)) ([ff0da3e](https://github.com/vascoguita/yapyap/commit/ff0da3e202de8f128a09f833013b676d53e5f23d)), closes [#770](https://github.com/vascoguita/yapyap/issues/770)
* **assistant:** show Undo in place of the suggestions ([0f5c1a1](https://github.com/vascoguita/yapyap/commit/0f5c1a110204ae8239ab18c4f6b6007f2c073ee0))
* **assistant:** square the box under the tray at once, without WhatsApp's corner easing ([07f1c78](https://github.com/vascoguita/yapyap/commit/07f1c788b1857c33781f68f70cc1e116d4e16c61))
* **assistant:** suggest for the open chat once it is set up or allowed ([40c11af](https://github.com/vascoguita/yapyap/commit/40c11afda5503c638f443d1db726a64ef820e9ba))
* **assistant:** take only fenced replies, never the model's reasoning ([#751](https://github.com/vascoguita/yapyap/issues/751)) ([e2645a1](https://github.com/vascoguita/yapyap/commit/e2645a1f49e609196f3021f9032d15a723ba82f1)), closes [#750](https://github.com/vascoguita/yapyap/issues/750)
* **assistant:** take only the user's message becoming the chat's last for a send ([79ac580](https://github.com/vascoguita/yapyap/commit/79ac5801444adc44eeda7034e0c45b1dc8f46dff))
* **assistant:** write suggestions again when the last message is edited ([#745](https://github.com/vascoguita/yapyap/issues/745)) ([8eae9dd](https://github.com/vascoguita/yapyap/commit/8eae9dd86965f1f1d528e5aa3ef6d89924591e7b)), closes [#739](https://github.com/vascoguita/yapyap/issues/739)
* **deps:** type Electron's windows as its statics return them ([d8463d5](https://github.com/vascoguita/yapyap/commit/d8463d5453807db756df7ba72eb105f0b3b44778))
* **packaging:** drop the deprecated verified parameter from the Homebrew casks ([#756](https://github.com/vascoguita/yapyap/issues/756)) ([86d38f2](https://github.com/vascoguita/yapyap/commit/86d38f240a7492b9c0025579e208887fee97ce5d)), closes [#755](https://github.com/vascoguita/yapyap/issues/755)
* **settings:** name custom code by its scope and fold what all accounts run ([#749](https://github.com/vascoguita/yapyap/issues/749)) ([fddcd4a](https://github.com/vascoguita/yapyap/commit/fddcd4a2008212d58700d15e04f44671d0279f49))
* **settings:** show what all accounts run when custom code is for one account ([cd7d48f](https://github.com/vascoguita/yapyap/commit/cd7d48f9b31145001dc0af98d2ba0ac053a48c75)), closes [#748](https://github.com/vascoguita/yapyap/issues/748)
* **spelling:** announce a dictionary's state with an output element ([0eca5d6](https://github.com/vascoguita/yapyap/commit/0eca5d6fbcc971ac343f7fa07ecc27a78d7912b1))
* **spelling:** say how many languages are chosen apart from the limit ([ca8c75a](https://github.com/vascoguita/yapyap/commit/ca8c75a9f8ba94d38016eb166f1782f5c37b9d73))

## [0.3.1](https://github.com/vascoguita/yapyap/compare/v0.3.0...v0.3.1) (2026-11-20)


### Features

* **accounts:** restyle the multi-account UI to match Settings ([#648](https://github.com/vascoguita/yapyap/issues/648)) ([9410f83](https://github.com/vascoguita/yapyap/commit/9410f834482505515a5c7406f38083850a87c6a4)), closes [#647](https://github.com/vascoguita/yapyap/issues/647)
* **appearance:** stop zooming with a pinch or Ctrl and the wheel ([#625](https://github.com/vascoguita/yapyap/issues/625)) ([4bfc0aa](https://github.com/vascoguita/yapyap/commit/4bfc0aaf53f9c8e948a825ec344553697dbac65c)), closes [#624](https://github.com/vascoguita/yapyap/issues/624)
* **assistant:** call it "AI Assistant" wherever people read it ([#646](https://github.com/vascoguita/yapyap/issues/646)) ([3f7edb9](https://github.com/vascoguita/yapyap/commit/3f7edb9e957df7e083d5ac3960cdf6c81eb013f9)), closes [#645](https://github.com/vascoguita/yapyap/issues/645)
* **assistant:** describe suggestions and every rewrite way, and recover from a cleared draft ([cdf9355](https://github.com/vascoguita/yapyap/commit/cdf9355c8a1a62780f32552a7bae30e36f0ed2f7)), closes [#629](https://github.com/vascoguita/yapyap/issues/629)
* **assistant:** drop Automatic and the private model, and let the model server be anywhere ([#628](https://github.com/vascoguita/yapyap/issues/628)) ([45642df](https://github.com/vascoguita/yapyap/commit/45642dfad48cc29c2b0cfe4e9bcaa36517947624)), closes [#627](https://github.com/vascoguita/yapyap/issues/627)
* **assistant:** send the chat with every request, under one cached prompt ([#630](https://github.com/vascoguita/yapyap/issues/630)) ([8830c1b](https://github.com/vascoguita/yapyap/commit/8830c1b81a0b111046a8e4b3bbf426b01b161236)), closes [#629](https://github.com/vascoguita/yapyap/issues/629)
* **assistant:** suggest what to send next whatever the chat ends in ([#725](https://github.com/vascoguita/yapyap/issues/725)) ([03f543d](https://github.com/vascoguita/yapyap/commit/03f543ddebd95d2ddacd48f963bb0bb55cf9a520)), closes [#723](https://github.com/vascoguita/yapyap/issues/723)
* choose spelling languages in Settings › Spelling ([#711](https://github.com/vascoguita/yapyap/issues/711)) ([28dee58](https://github.com/vascoguita/yapyap/commit/28dee581f3744cd4a6c11e24b6a6fd5fe0314c0a)), closes [#701](https://github.com/vascoguita/yapyap/issues/701)
* **menu:** regroup the application menu and drop the Assistant menu ([#636](https://github.com/vascoguita/yapyap/issues/636)) ([91b09ce](https://github.com/vascoguita/yapyap/commit/91b09ce4c41c950646ceb3e1e4ea771060200927)), closes [#635](https://github.com/vascoguita/yapyap/issues/635)
* record JavaScript call stacks in performance traces ([#698](https://github.com/vascoguita/yapyap/issues/698)) ([712eeba](https://github.com/vascoguita/yapyap/commit/712eebaab9aed8c16e49eb195882fe334a040a32)), closes [#697](https://github.com/vascoguita/yapyap/issues/697)
* say menu bar on macOS in the Start in the background hint ([1300175](https://github.com/vascoguita/yapyap/commit/13001755104c5dfe74b5fadf54a960f894471159)), closes [#699](https://github.com/vascoguita/yapyap/issues/699)
* **settings:** show settings a page at a time, in cards of rows ([#623](https://github.com/vascoguita/yapyap/issues/623)) ([e8a631b](https://github.com/vascoguita/yapyap/commit/e8a631b6a001104dfe8f693222be649b5bd7670d)), closes [#622](https://github.com/vascoguita/yapyap/issues/622)
* start in the background only when YapYap starts at login ([#700](https://github.com/vascoguita/yapyap/issues/700)) ([3054495](https://github.com/vascoguita/yapyap/commit/3054495c305d277bdaadf104a863e19e1779409e)), closes [#699](https://github.com/vascoguita/yapyap/issues/699)


### Bug Fixes

* **assistant:** give up on a look at the open chat that never answers ([#722](https://github.com/vascoguita/yapyap/issues/722)) ([dcbf403](https://github.com/vascoguita/yapyap/commit/dcbf403cb5581357a3a39266f833520ec9dbc3df)), closes [#721](https://github.com/vascoguita/yapyap/issues/721)
* **assistant:** strip echoed draft tags without a backtracking regex ([cf8c985](https://github.com/vascoguita/yapyap/commit/cf8c985668ab17164ac14c4de49e107333e16f47)), closes [#629](https://github.com/vascoguita/yapyap/issues/629)
* keep no secrets under Chromium's shared Linux key ([#718](https://github.com/vascoguita/yapyap/issues/718)) ([66d2025](https://github.com/vascoguita/yapyap/commit/66d2025dcfdca8ddb8681d71aac0387cc6e71de8)), closes [#717](https://github.com/vascoguita/yapyap/issues/717)
* **permissions:** ask about the microphone and camera on top of the window that asked ([#726](https://github.com/vascoguita/yapyap/issues/726)) ([9954728](https://github.com/vascoguita/yapyap/commit/9954728e44e319cb353e70c868b058a6ef5d21cf)), closes [#724](https://github.com/vascoguita/yapyap/issues/724)

## [0.3.0](https://github.com/vascoguita/yapyap/compare/v0.2.0...v0.3.0) (2026-11-14)


### ⚠ BREAKING CHANGES

* remove the quick access panel ([#586](https://github.com/vascoguita/yapyap/issues/586))
* remove the quick access panel
* remove extensions, the marketplace and the call recorder ([#574](https://github.com/vascoguita/yapyap/issues/574))
* remove extensions, the marketplace and the call recorder

### Features

* **adapter:** resize the chat list with the mouse and keyboard, per account ([#490](https://github.com/vascoguita/yapyap/issues/490)) ([9682344](https://github.com/vascoguita/yapyap/commit/96823441b952f8843638116da9416e2d199d3c63))
* **agents:** add an opt-in MCP server for AI agents ([#577](https://github.com/vascoguita/yapyap/issues/577)) ([4144067](https://github.com/vascoguita/yapyap/commit/4144067339d73402b5b4af9754654e442d7769ab)), closes [#576](https://github.com/vascoguita/yapyap/issues/576)
* **agents:** open chats by number, and let agents search the token's chats ([cbf0d5e](https://github.com/vascoguita/yapyap/commit/cbf0d5e6fbc99a22a270203a70cf92a2164df3d7)), closes [#576](https://github.com/vascoguita/yapyap/issues/576)
* **ai-assistant:** catch up on unread chats from the chat list ([#492](https://github.com/vascoguita/yapyap/issues/492)) ([a6e2a87](https://github.com/vascoguita/yapyap/commit/a6e2a87da773c38988b2067685e981293f813345)), closes [#106](https://github.com/vascoguita/yapyap/issues/106)
* **ai-assistant:** show and switch the model in the bar, with Auto picking it ([#472](https://github.com/vascoguita/yapyap/issues/472)) ([b68a690](https://github.com/vascoguita/yapyap/commit/b68a6909a9fdd6a0eb9ed69c7b8b711534f98ecd))
* **assistant:** find the AI model running on this computer with one click ([#480](https://github.com/vascoguita/yapyap/issues/480)) ([d6d5a53](https://github.com/vascoguita/yapyap/commit/d6d5a534f665d975aee357f22137ee4dd3e91494))
* **assistant:** make the AI assistant part of YapYap ([#505](https://github.com/vascoguita/yapyap/issues/505)) ([9633cbf](https://github.com/vascoguita/yapyap/commit/9633cbfd32de09899888537d75c42e32d09aca04))
* **assistant:** move the assistant into the message box ([#617](https://github.com/vascoguita/yapyap/issues/617)) ([0902557](https://github.com/vascoguita/yapyap/commit/0902557ad76877ebeccff4a7e8ee20e84448f01f)), closes [#616](https://github.com/vascoguita/yapyap/issues/616)
* **assistant:** rewrite the draft in place from the message box ([#610](https://github.com/vascoguita/yapyap/issues/610)) ([ff8520e](https://github.com/vascoguita/yapyap/commit/ff8520ee953d80af70dc7524b75c0c3914f0008f)), closes [#609](https://github.com/vascoguita/yapyap/issues/609)
* **assistant:** run a private model on this computer with wllama ([#488](https://github.com/vascoguita/yapyap/issues/488)) ([2f6ad8c](https://github.com/vascoguita/yapyap/commit/2f6ad8c426b901ebe000f0dbcc9841b15dea5804))
* **assistant:** show the bar inside the chat, right above the message box ([#469](https://github.com/vascoguita/yapyap/issues/469)) ([2427e74](https://github.com/vascoguita/yapyap/commit/2427e74bee434cc04bebd6aeffdd0f42767257ec))
* **assistant:** suggest replies automatically when a message arrives in the open chat ([#473](https://github.com/vascoguita/yapyap/issues/473)) ([390e005](https://github.com/vascoguita/yapyap/commit/390e0053ed2bf2d48a2148ed8a6c38765e49e65a))
* **extensions:** let extensions holding local-model run a model in their page ([9a7a564](https://github.com/vascoguita/yapyap/commit/9a7a564418001fca110482e521390eee5cb1b18f))
* **extensions:** local-model capability for running a model in the extension page ([#481](https://github.com/vascoguita/yapyap/issues/481)) ([f26a127](https://github.com/vascoguita/yapyap/commit/f26a12778e67effbbd1b096aeef3daeabeecfb1e))
* **extensions:** read unread chats from the chat list for chat:read-unread-summary ([056b917](https://github.com/vascoguita/yapyap/commit/056b917562be5d0fd82174ce7e12356d41441a06))
* **extensions:** unread summary from the chat list, without opening a chat ([#487](https://github.com/vascoguita/yapyap/issues/487)) ([8a6fa06](https://github.com/vascoguita/yapyap/commit/8a6fa0638040d61e42263af6ee9bdbda71821a2f))
* **notifications:** show the chat's picture in message notifications ([#573](https://github.com/vascoguita/yapyap/issues/573)) ([6b3e08f](https://github.com/vascoguita/yapyap/commit/6b3e08f0a6259c320c8fedf431fa68c2b423ebd0)), closes [#572](https://github.com/vascoguita/yapyap/issues/572)
* **packaging:** let signed macOS builds update themselves under Homebrew ([fba555a](https://github.com/vascoguita/yapyap/commit/fba555aac2ba77a8b07c9841907f251e21116d5c))
* **packaging:** publish to a Homebrew tap; run every SonarQube Cloud rule as it ships ([#600](https://github.com/vascoguita/yapyap/issues/600)) ([19a3bb2](https://github.com/vascoguita/yapyap/commit/19a3bb26694e3f699356e710e9401a10a1489bda))
* **settings:** list the sections at the top, each a jump to its heading ([#550](https://github.com/vascoguita/yapyap/issues/550)) ([5703053](https://github.com/vascoguita/yapyap/commit/5703053b6ff766f760c15d61863a2c25a65b9081)), closes [#549](https://github.com/vascoguita/yapyap/issues/549)


### Bug Fixes

* **a11y:** quieter live regions, a focused discard prompt and named buttons ([#548](https://github.com/vascoguita/yapyap/issues/548)) ([d1f45a3](https://github.com/vascoguita/yapyap/commit/d1f45a35bfebf7967360c50b5079159f7c87417b)), closes [#545](https://github.com/vascoguita/yapyap/issues/545)
* **about:** call the GitHub issues link "Issue tracker" ([5309f8f](https://github.com/vascoguita/yapyap/commit/5309f8f95e3187e508ae3f9576c30b06b8755c78))
* **adapter:** tell group chats apart by the sender names only groups show ([#486](https://github.com/vascoguita/yapyap/issues/486)) ([eede835](https://github.com/vascoguita/yapyap/commit/eede8353bd85dbfb4228a52969ce52ee849fb258))
* **agents:** add the typed chat on Enter, and say when the list is empty ([4a001fd](https://github.com/vascoguita/yapyap/commit/4a001fded2bb65bc87e2856302fb7182e439ca11))
* **agents:** let the system give the MCP server's port ([b2e99ce](https://github.com/vascoguita/yapyap/commit/b2e99cee7e090ec394663cc1e1b6c3bdef4d8b57))
* **agents:** open chats that WhatsApp's chat list has not loaded yet ([bfbe007](https://github.com/vascoguita/yapyap/commit/bfbe0071c2589ed71e565c7d830b503f27e6e938)), closes [#576](https://github.com/vascoguita/yapyap/issues/576)
* **agents:** scroll the box that holds WhatsApp's chat list ([faf5c17](https://github.com/vascoguita/yapyap/commit/faf5c17442b83a69ddafc11912ebc1830f70400e)), closes [#576](https://github.com/vascoguita/yapyap/issues/576)
* **ai-assistant:** retry the panel's state with growing waits while YapYap's rate refuses ([043c234](https://github.com/vascoguita/yapyap/commit/043c234851732b5a3b7ee78f1f7bf6114d29c12d))
* **ai-assistant:** send the key again until the hidden page answers, so it is never lost ([#485](https://github.com/vascoguita/yapyap/issues/485)) ([eeed081](https://github.com/vascoguita/yapyap/commit/eeed08144598861b9b2f11a32da15b90cafdcb2e))
* **assistant:** keep bar requests until the extension listens, and test the bar's drawing ([6e41c38](https://github.com/vascoguita/yapyap/commit/6e41c383288b3b7a1d43e3a50cd9afbe054d7ba7))
* **assistant:** keep the chat's last message in view as the bar opens ([#608](https://github.com/vascoguita/yapyap/issues/608)) ([e562cc5](https://github.com/vascoguita/yapyap/commit/e562cc5ec4ba292b486d8229115201a7def4fabf)), closes [#607](https://github.com/vascoguita/yapyap/issues/607)
* **assistant:** keep the last message in view as suggestions go ([2637e71](https://github.com/vascoguita/yapyap/commit/2637e71f5a71bbac9cb97941aa1463360224f229)), closes [#616](https://github.com/vascoguita/yapyap/issues/616)
* **assistant:** let the first look at the open chat only find it ([f51fc10](https://github.com/vascoguita/yapyap/commit/f51fc10a02857fd7ec86b38fa8e91a9e89198881)), closes [#618](https://github.com/vascoguita/yapyap/issues/618)
* **assistant:** make the model list readable and list Auto's model once ([#606](https://github.com/vascoguita/yapyap/issues/606)) ([62f2ae2](https://github.com/vascoguita/yapyap/commit/62f2ae2b97488303305b39627e8f42a42804b2b0)), closes [#605](https://github.com/vascoguita/yapyap/issues/605)
* **assistant:** put the bar above the message box and over the wallpaper on real WhatsApp ([#483](https://github.com/vascoguita/yapyap/issues/483)) ([1b70670](https://github.com/vascoguita/yapyap/commit/1b706709078d1db806a0b54a4b19f960f6b49fd3))
* **assistant:** replace the draft, and show the rewrite button's way ([950b7c5](https://github.com/vascoguita/yapyap/commit/950b7c5994104d75aeffe9c8a44d8f2e6c8b9137)), closes [#609](https://github.com/vascoguita/yapyap/issues/609)
* **assistant:** take suggestions away when another chat opens ([#583](https://github.com/vascoguita/yapyap/issues/583)) ([bc89a3e](https://github.com/vascoguita/yapyap/commit/bc89a3e584a98954057acd89e02a7e4219345dfe))
* **assistant:** take the first look at the open chat before focus ([9e1b958](https://github.com/vascoguita/yapyap/commit/9e1b9581b2c8f93b301441a2cfc012b60caafdd9)), closes [#618](https://github.com/vascoguita/yapyap/issues/618)
* **deps:** move the build tools to minimatch 11 ([#595](https://github.com/vascoguita/yapyap/issues/595)) ([ce9fd08](https://github.com/vascoguita/yapyap/commit/ce9fd08c03acfffe6d3b500a4ab583d38487e023))
* **deps:** move the deploy tools' undici to 7.30.2 ([#613](https://github.com/vascoguita/yapyap/issues/613)) ([17be5d4](https://github.com/vascoguita/yapyap/commit/17be5d495e06029ffbcc621b39c105db01636602)), closes [#611](https://github.com/vascoguita/yapyap/issues/611)
* **deps:** move undici to 7.30.2 for six new advisories ([#612](https://github.com/vascoguita/yapyap/issues/612)) ([3d994b7](https://github.com/vascoguita/yapyap/commit/3d994b7eef848ec571a269f9f789593ea491a727)), closes [#611](https://github.com/vascoguita/yapyap/issues/611)
* **deps:** update knip to 6.44.1 for its path traversal advisory ([#598](https://github.com/vascoguita/yapyap/issues/598)) ([1b2618a](https://github.com/vascoguita/yapyap/commit/1b2618a221f5c9c24758e733d75cd22fd67dce3e))
* **docs:** style the download button on the install page too ([#580](https://github.com/vascoguita/yapyap/issues/580)) ([d17df45](https://github.com/vascoguita/yapyap/commit/d17df453c9527674fadd390a679005e1f8683594))
* **extensions:** say the unread summary grant also reads each chat's latest message ([4324db4](https://github.com/vascoguita/yapyap/commit/4324db49dc35cfe6387ac600091e29d487f97773))
* **extensions:** show names, say what failed, and keep the Marketplace in place ([#542](https://github.com/vascoguita/yapyap/issues/542)) ([d652278](https://github.com/vascoguita/yapyap/commit/d65227848d74491c5cc6fefe5b351d39b059d3db)), closes [#541](https://github.com/vascoguita/yapyap/issues/541)
* keep the assistant's notice on the first look, and recalibrate the Linux account budget ([#620](https://github.com/vascoguita/yapyap/issues/620)) ([dd1eaca](https://github.com/vascoguita/yapyap/commit/dd1eacae4b70a8875a9fd59f0e6cd9705a75c62c))
* **main:** catalog install errors, one Check Spelling item, and say when diagnostics are copied ([#561](https://github.com/vascoguita/yapyap/issues/561)) ([3140c37](https://github.com/vascoguita/yapyap/commit/3140c371a14b1258d8bd88d3fdd559dd97f765ec)), closes [#560](https://github.com/vascoguita/yapyap/issues/560)
* offer newer betas, keep the last account, gate Record on consent, guard Escape ([#506](https://github.com/vascoguita/yapyap/issues/506)) ([788f8ae](https://github.com/vascoguita/yapyap/commit/788f8aef8ab962c0d4056fbcaad42c8ae8b8f238)), closes [#501](https://github.com/vascoguita/yapyap/issues/501)
* **packaging:** declare the casks' minimum macOS ([8ec3e1f](https://github.com/vascoguita/yapyap/commit/8ec3e1fa40c8ebb52017a888a868906889a8a0ef))
* patch the docs site's Vite advisory and clear the open SonarQube issues ([#462](https://github.com/vascoguita/yapyap/issues/462)) ([9ef391e](https://github.com/vascoguita/yapyap/commit/9ef391e240bca0ee98cb7db947046b1eb24815d5))
* **release:** let extension release PRs pass lint and list each change once ([#479](https://github.com/vascoguita/yapyap/issues/479)) ([0412e77](https://github.com/vascoguita/yapyap/commit/0412e77272c765c9e2ed8ac646730910ab9e2537))
* **release:** read the marketplace entry once, and bound the notes cleanup ([2e3a70f](https://github.com/vascoguita/yapyap/commit/2e3a70f5a1e152acf9eec982301d82bda4886b30))
* **release:** the assistant needs YapYap 0.2.1, the release that brings its bar ([55ce0cb](https://github.com/vascoguita/yapyap/commit/55ce0cbf9586a62876cbead0841614592d9c059b))
* **scripts:** point the mutation scope at the moved security and window modules ([082e38f](https://github.com/vascoguita/yapyap/commit/082e38f9b30c8462769fcefdc8cbeb232638af2a))
* **settings:** give the section links WCAG 2.2's 24 px target size ([9659b0a](https://github.com/vascoguita/yapyap/commit/9659b0a4a149d9c267f0de72f6df0ae976f94d5f))
* **ui:** keep wrapped radio options far enough apart for target size ([d3a3b9e](https://github.com/vascoguita/yapyap/commit/d3a3b9e14d2dd0d2543e0cb429ee2a224b0098a2))
* **ui:** use one button casing, one set of trust labels and US English ([#530](https://github.com/vascoguita/yapyap/issues/530)) ([492044b](https://github.com/vascoguita/yapyap/commit/492044bd523daf70019753727b873aa2be1a6426)), closes [#528](https://github.com/vascoguita/yapyap/issues/528)
* **window:** keep a window started minimized hidden when it was last maximized ([#459](https://github.com/vascoguita/yapyap/issues/459)) ([72bdf40](https://github.com/vascoguita/yapyap/commit/72bdf40b965ec5011903f05f22de27864eac2eef))


### Performance

* **extensions:** start extensions on demand and stop them once idle ([#529](https://github.com/vascoguita/yapyap/issues/529)) ([c310d77](https://github.com/vascoguita/yapyap/commit/c310d7736e9ecfbdad5b52a117a0dea49be33004)), closes [#495](https://github.com/vascoguita/yapyap/issues/495)
* run no renderer for the main window and load the updater lazily ([#497](https://github.com/vascoguita/yapyap/issues/497)) ([4f0c8ff](https://github.com/vascoguita/yapyap/commit/4f0c8ffbd39612651d2ddc56340080a6c7d7605e)), closes [#496](https://github.com/vascoguita/yapyap/issues/496)


### Code Refactoring

* remove extensions, the marketplace and the call recorder ([#574](https://github.com/vascoguita/yapyap/issues/574)) ([a0d4ebb](https://github.com/vascoguita/yapyap/commit/a0d4ebbf12a3a1b26add9d8a9c5fa5ee2f602934)), closes [#571](https://github.com/vascoguita/yapyap/issues/571)
* remove the quick access panel ([#586](https://github.com/vascoguita/yapyap/issues/586)) ([8860903](https://github.com/vascoguita/yapyap/commit/8860903f8eae477ca1f06c6228828243f48b9c76)), closes [#585](https://github.com/vascoguita/yapyap/issues/585)

## [0.2.0](https://github.com/vascoguita/yapyap/compare/v0.1.1...v0.2.0) (2026-10-29)


### ⚠ BREAKING CHANGES

* **extensions:** call plugins extensions everywhere, with no backward compatibility ([#427](https://github.com/vascoguita/yapyap/issues/427))
* **extensions:** call plugins extensions everywhere, with no backward compatibility

### Features

* **accounts:** show each account's WhatsApp profile photo in the sidebar ([#368](https://github.com/vascoguita/yapyap/issues/368)) ([72ef2ee](https://github.com/vascoguita/yapyap/commit/72ef2ee7387ee99ae5fc965cf6ce9be69c215c01))
* **assistant:** suggest and send replies from a bar beneath the open chat ([#413](https://github.com/vascoguita/yapyap/issues/413)) ([4391e09](https://github.com/vascoguita/yapyap/commit/4391e095444b32a783b289c2d400186c5b508582)), closes [#407](https://github.com/vascoguita/yapyap/issues/407)
* **autostart:** start at login in the Flatpak through the Background portal ([#453](https://github.com/vascoguita/yapyap/issues/453)) ([6d70878](https://github.com/vascoguita/yapyap/commit/6d708780f540b3f59ca9012d0cced8721a891d32)), closes [#234](https://github.com/vascoguita/yapyap/issues/234)
* **call-recorder:** record calls from YapYap's own extension, after the user agrees ([#444](https://github.com/vascoguita/yapyap/issues/444)) ([7a59d92](https://github.com/vascoguita/yapyap/commit/7a59d926a6c411671adefe3f7f30e5f3c85f4180)), closes [#393](https://github.com/vascoguita/yapyap/issues/393)
* **call-recorder:** suggest keys to record and to stop ([#451](https://github.com/vascoguita/yapyap/issues/451)) ([f5b4763](https://github.com/vascoguita/yapyap/commit/f5b47633024192d695e2a4630d1b2c801f998754)), closes [#443](https://github.com/vascoguita/yapyap/issues/443)
* **extensions:** ask before an extension uses each server on this computer ([f28a0e3](https://github.com/vascoguita/yapyap/commit/f28a0e3143872cdf7b9de3ab11a717a6042b384a))
* **extensions:** let a command suggest keyboard keys, given when nothing else has them ([#447](https://github.com/vascoguita/yapyap/issues/447)) ([07f5061](https://github.com/vascoguita/yapyap/commit/07f5061fc0f008415be1118e18d668edc71a66d4)), closes [#443](https://github.com/vascoguita/yapyap/issues/443)
* **i18n:** move UI text to a JSON catalog with typed, checked translations ([#375](https://github.com/vascoguita/yapyap/issues/375)) ([e5a76e9](https://github.com/vascoguita/yapyap/commit/e5a76e985fb424d1c0fb929dee0287725e2a8d2a))
* **i18n:** style YapYap's windows with logical properties, and check it in lint ([#425](https://github.com/vascoguita/yapyap/issues/425)) ([f47ae91](https://github.com/vascoguita/yapyap/commit/f47ae910b84062740ba35b271870b940551b1aba)), closes [#111](https://github.com/vascoguita/yapyap/issues/111)
* **marketplace:** browse and install verified plugins from a Marketplace tab ([e6ae199](https://github.com/vascoguita/yapyap/commit/e6ae199d7e441e918023c0dfa364bb706c2a9f5a)), closes [#388](https://github.com/vascoguita/yapyap/issues/388)
* **marketplace:** browse, install and update verified plugins in a Marketplace tab ([#418](https://github.com/vascoguita/yapyap/issues/418)) ([c784556](https://github.com/vascoguita/yapyap/commit/c784556fe3867dce3d9ce7458a17efccaab38d2d))
* **marketplace:** build, check and sign the plugin index, and publish it with the package site ([#415](https://github.com/vascoguita/yapyap/issues/415)) ([76392a1](https://github.com/vascoguita/yapyap/commit/76392a176641e696a389acdcd4d471fe0b9a02e5)), closes [#387](https://github.com/vascoguita/yapyap/issues/387)
* **marketplace:** carry each version's release notes to the website and the update ([#448](https://github.com/vascoguita/yapyap/issues/448)) ([194683a](https://github.com/vascoguita/yapyap/commit/194683a293b563fb284a089142f6ec5474c97906)), closes [#434](https://github.com/vascoguita/yapyap/issues/434)
* **marketplace:** show screenshots of each extension on its page, served beside the index ([#450](https://github.com/vascoguita/yapyap/issues/450)) ([776da47](https://github.com/vascoguita/yapyap/commit/776da475e3046b12ba7c50707315a03e841a5008)), closes [#434](https://github.com/vascoguita/yapyap/issues/434)
* **marketplace:** stop installed copies of pulled versions and say why ([0297d26](https://github.com/vascoguita/yapyap/commit/0297d26d3ca14ab7ddb18479a6bd74d86d3a41cf)), closes [#388](https://github.com/vascoguita/yapyap/issues/388)
* **plugins:** give plugin panels YapYap's look by default ([#397](https://github.com/vascoguita/yapyap/issues/397)) ([463616c](https://github.com/vascoguita/yapyap/commit/463616c1924d784b953068a673eb7bb60336d3fd))
* **plugins:** install from Install in YapYap links, through the marketplace and consent ([#421](https://github.com/vascoguita/yapyap/issues/421)) ([52e3a8b](https://github.com/vascoguita/yapyap/commit/52e3a8b2531a9e75820837207da456ec0c58a570)), closes [#389](https://github.com/vascoguita/yapyap/issues/389)
* **recording:** choose where call recordings are saved, in Settings ([#445](https://github.com/vascoguita/yapyap/issues/445)) ([00c0212](https://github.com/vascoguita/yapyap/commit/00c0212e1d8a01c53d011602fcc3d1be8a022cb1)), closes [#442](https://github.com/vascoguita/yapyap/issues/442)
* **recording:** record a call, after the user's click and consent, to a local file ([#429](https://github.com/vascoguita/yapyap/issues/429)) ([4843157](https://github.com/vascoguita/yapyap/commit/4843157affa68ccb194467f7c4b98a43ba845eac)), closes [#392](https://github.com/vascoguita/yapyap/issues/392)
* **recording:** record calls as WAV when Settings says so ([#454](https://github.com/vascoguita/yapyap/issues/454)) ([cd329c8](https://github.com/vascoguita/yapyap/commit/cd329c8e1d960b37cc94f7b28a68d6240de43ab4)), closes [#442](https://github.com/vascoguita/yapyap/issues/442)
* **shortcuts:** change or remove the keys of an extension's commands ([#452](https://github.com/vascoguita/yapyap/issues/452)) ([dd3253c](https://github.com/vascoguita/yapyap/commit/dd3253c7c331334fe65d0690f0b3e27fd29caba4)), closes [#443](https://github.com/vascoguita/yapyap/issues/443)


### Bug Fixes

* **accounts:** look for the account photo again each minute until found ([#382](https://github.com/vascoguita/yapyap/issues/382)) ([6532427](https://github.com/vascoguita/yapyap/commit/6532427263609f6e1ffe7551c3810e08e40a0090))
* **adapter:** tell the account's own messages by today's markers ([#411](https://github.com/vascoguita/yapyap/issues/411)) ([c03e123](https://github.com/vascoguita/yapyap/commit/c03e12336cb482bd6c75f1c6aaa56f08a1ab83fe))
* **composer:** give WhatsApp's view the keyboard before typing a draft into it ([#438](https://github.com/vascoguita/yapyap/issues/438)) ([636c29d](https://github.com/vascoguita/yapyap/commit/636c29d193f22d893ddef0259ccb08a0fc15845d)), closes [#376](https://github.com/vascoguita/yapyap/issues/376)
* **extensions:** ask before using each local server, and let approved ones like Ollama answer ([#455](https://github.com/vascoguita/yapyap/issues/455)) ([c04576e](https://github.com/vascoguita/yapyap/commit/c04576edf944afd5b40b2b65e422e0138deaf05a))
* **extensions:** check record keys, which TypeBox let through unchecked ([e20b793](https://github.com/vascoguita/yapyap/commit/e20b793cbc3cba5f1304dcef7eef3acaf9228dce)), closes [#426](https://github.com/vascoguita/yapyap/issues/426)
* **extensions:** keep typed settings when the window closes, and say whether they were saved ([#433](https://github.com/vascoguita/yapyap/issues/433)) ([38ced35](https://github.com/vascoguita/yapyap/commit/38ced3554c796014a09ecce3578fa42e0722580d)), closes [#431](https://github.com/vascoguita/yapyap/issues/431)
* **extensions:** let local-network extensions reach Ollama and other origin-checking local servers ([3bc52f7](https://github.com/vascoguita/yapyap/commit/3bc52f7c234dfd4025fb25024e0d825c51b8afe4))
* **extensions:** list a marketplace extension's permissions as a list, and style its search ([4f4ce8a](https://github.com/vascoguita/yapyap/commit/4f4ce8a4bf1df3b7aebcc29a3719d6a5b4b90abc)), closes [#385](https://github.com/vascoguita/yapyap/issues/385)
* **extensions:** trust a new first-party signing key ([182f27c](https://github.com/vascoguita/yapyap/commit/182f27c16be3da093501a529d960735f03d1f13e)), closes [#426](https://github.com/vascoguita/yapyap/issues/426)
* **i18n:** keep dots out of catalog keys, nesting setting texts by section ([#416](https://github.com/vascoguita/yapyap/issues/416)) ([87a8d91](https://github.com/vascoguita/yapyap/commit/87a8d913644f4679a1defdde570a664cb973a50f)), closes [#374](https://github.com/vascoguita/yapyap/issues/374)
* **marketplace:** handle arrow keys on the tabs, and check installs by the listing and record ([ff76484](https://github.com/vascoguita/yapyap/commit/ff7648417c3f0f341b696a859e47a38dc1dbd999))
* **notifications:** withdraw an account's notifications once nothing is unread ([#399](https://github.com/vascoguita/yapyap/issues/399)) ([21af142](https://github.com/vascoguita/yapyap/commit/21af142c7645e4e2496d6c91cd787022e66ec0b4))
* **recording:** size a WAV file through the handle it is written by ([73e0fb8](https://github.com/vascoguita/yapyap/commit/73e0fb88fc542b2e98d484a8d211512c0edc68b6)), closes [#442](https://github.com/vascoguita/yapyap/issues/442)
* **recovery:** count GPU crashes once per run, and none while quitting ([#380](https://github.com/vascoguita/yapyap/issues/380)) ([3053436](https://github.com/vascoguita/yapyap/commit/3053436e07e664c02b959014828b39b469885a74))
* **recovery:** stop the memory watchdog when its renderer is destroyed ([#378](https://github.com/vascoguita/yapyap/issues/378)) ([ee4cdf4](https://github.com/vascoguita/yapyap/commit/ee4cdf44afa5200b7e31f05fb5904338a97fe796))
* **release:** sign macOS builds when the Developer ID certificate is set ([#405](https://github.com/vascoguita/yapyap/issues/405)) ([f912aea](https://github.com/vascoguita/yapyap/commit/f912aeacdd11361053e73aa6eda3d5710f7cd0fa))


### Performance

* **i18n:** make number and plural rules on first use, not when a page starts ([5cb243b](https://github.com/vascoguita/yapyap/commit/5cb243bd349803d9a44bde13d50ef367fb10aadb)), closes [#428](https://github.com/vascoguita/yapyap/issues/428)


### Reverts

* **i18n:** make Intl rules at start again, as making them lazily saved nothing ([dd83a5c](https://github.com/vascoguita/yapyap/commit/dd83a5c4b1fcd0835ffcb7a80d1d0901c11bfa1e)), closes [#428](https://github.com/vascoguita/yapyap/issues/428)


### Code Refactoring

* **extensions:** call plugins extensions everywhere, with no backward compatibility ([#427](https://github.com/vascoguita/yapyap/issues/427)) ([4ea165d](https://github.com/vascoguita/yapyap/commit/4ea165dd7b45575652bbce24c809747169894714)), closes [#426](https://github.com/vascoguita/yapyap/issues/426)

## [0.1.1](https://github.com/vascoguita/yapyap/compare/v0.1.0...v0.1.1) (2026-10-25)


### Features

* **docs:** show how often YapYap was downloaded, on the site and in the README ([#357](https://github.com/vascoguita/yapyap/issues/357)) ([9c96218](https://github.com/vascoguita/yapyap/commit/9c96218f440b51f88099a543e7d6a94091a899dd))


### Bug Fixes

* **autostart:** take over the login entry only when its program is gone ([#365](https://github.com/vascoguita/yapyap/issues/365)) ([e277b87](https://github.com/vascoguita/yapyap/commit/e277b8723660be5cf884934d44a87a76c7a150dc))
* **packaging:** check only YapYap's pacman package after deploying ([#359](https://github.com/vascoguita/yapyap/issues/359)) ([ada1772](https://github.com/vascoguita/yapyap/commit/ada17728ebad501198bb4de41ffc8cbd14859c6c))
* **permissions:** let WhatsApp ask for the microphone and camera ([#364](https://github.com/vascoguita/yapyap/issues/364)) ([e9beee8](https://github.com/vascoguita/yapyap/commit/e9beee8c9c0734c2f777b09c0937355d122c10ff))

## 0.1.0 (2026-10-25)


### Features

* **accounts:** add a quick access panel that stays on top ([#287](https://github.com/vascoguita/yapyap/issues/287)) ([c19bb63](https://github.com/vascoguita/yapyap/commit/c19bb630f7e85963a8388ee6cd551bd4e1056036)), closes [#86](https://github.com/vascoguita/yapyap/issues/86)
* **accounts:** rename, recolor, turn off and remove accounts ([#244](https://github.com/vascoguita/yapyap/issues/244)) ([051bc43](https://github.com/vascoguita/yapyap/commit/051bc4367ad481d613cc0bb8af71991a7d5ac3f7)), closes [#58](https://github.com/vascoguita/yapyap/issues/58)
* **accounts:** run each account's whatsapp in its own view ([#242](https://github.com/vascoguita/yapyap/issues/242)) ([0ce73a1](https://github.com/vascoguita/yapyap/commit/0ce73a1d6baa3c09b1b35cd22e1f5454676d9c43)), closes [#56](https://github.com/vascoguita/yapyap/issues/56)
* **accounts:** run several whatsapp accounts side by side ([#243](https://github.com/vascoguita/yapyap/issues/243)) ([07c3b2a](https://github.com/vascoguita/yapyap/commit/07c3b2a0a5f507a6ebb2431e543a0e4837e6a75e)), closes [#56](https://github.com/vascoguita/yapyap/issues/56)
* **accounts:** run whatsapp in the account's own session partition ([#240](https://github.com/vascoguita/yapyap/issues/240)) ([260c8f0](https://github.com/vascoguita/yapyap/commit/260c8f0a3bb9bdd897050dbd918f677292e3029e)), closes [#56](https://github.com/vascoguita/yapyap/issues/56)
* **accounts:** show and reset each account's site permissions ([#266](https://github.com/vascoguita/yapyap/issues/266)) ([448314b](https://github.com/vascoguita/yapyap/commit/448314bb65a3065938e4f87e125300364a20c3a1)), closes [#77](https://github.com/vascoguita/yapyap/issues/77)
* **accounts:** switch accounts from a sidebar with unread badges ([#252](https://github.com/vascoguita/yapyap/issues/252)) ([1d37b39](https://github.com/vascoguita/yapyap/commit/1d37b39d89192f8650446ac456db4afc74dfa54c)), closes [#57](https://github.com/vascoguita/yapyap/issues/57)
* **adapter:** read the whatsapp page state from versioned landmarks ([#207](https://github.com/vascoguita/yapyap/issues/207)) ([5289070](https://github.com/vascoguita/yapyap/commit/52890701bfa97ead4d28de09e0f48e57fcd4d770)), closes [#32](https://github.com/vascoguita/yapyap/issues/32)
* **ai-assistant:** ask a model on this computer, and only that in local-only mode ([#324](https://github.com/vascoguita/yapyap/issues/324)) ([34be801](https://github.com/vascoguita/yapyap/commit/34be801e2b92d072fd3310cbffb29fbae359dd2d)), closes [#103](https://github.com/vascoguita/yapyap/issues/103)
* **ai-assistant:** bundle the plugin and take the user's API key in its panel ([#316](https://github.com/vascoguita/yapyap/issues/316)) ([ecabb69](https://github.com/vascoguita/yapyap/commit/ecabb6961d469b3590314e247439b7b3a2769a10))
* **ai-assistant:** rewrite the user's draft in the style they choose ([#325](https://github.com/vascoguita/yapyap/issues/325)) ([7aa62e6](https://github.com/vascoguita/yapyap/commit/7aa62e6fb0fca1ae3260f0b85c858b029fcdd7a0)), closes [#105](https://github.com/vascoguita/yapyap/issues/105)
* **ai-assistant:** stream replies from Claude through a provider interface ([#314](https://github.com/vascoguita/yapyap/issues/314)) ([6e65221](https://github.com/vascoguita/yapyap/commit/6e652210c4de026add0503e9258d3d90399d8803))
* **ai-assistant:** stream replies from OpenAI and compatible servers ([#315](https://github.com/vascoguita/yapyap/issues/315)) ([9155f73](https://github.com/vascoguita/yapyap/commit/9155f734a2e56279d991324682caeb31f55013a6))
* **ai-assistant:** suggest replies in chats the user allows, after showing what is sent ([#317](https://github.com/vascoguita/yapyap/issues/317)) ([69db0c6](https://github.com/vascoguita/yapyap/commit/69db0c607a885bcc976442e6499c41ba7a07248f)), closes [#104](https://github.com/vascoguita/yapyap/issues/104), [#107](https://github.com/vascoguita/yapyap/issues/107)
* **ai-assistant:** summarize the open chat in the panel, after showing what is sent ([#326](https://github.com/vascoguita/yapyap/issues/326)) ([024e177](https://github.com/vascoguita/yapyap/commit/024e1779ccbefa4f679a9b2132e9a4308407661f))
* **appearance:** light, dark and system themes applied live ([#160](https://github.com/vascoguita/yapyap/issues/160)) ([92212f3](https://github.com/vascoguita/yapyap/commit/92212f3eaab3f6ba7befdd9bf1f818fb7bd5bab0)), closes [#47](https://github.com/vascoguita/yapyap/issues/47)
* **appearance:** set the interface scale in settings and turn off pinch zoom ([#260](https://github.com/vascoguita/yapyap/issues/260)) ([6fd1497](https://github.com/vascoguita/yapyap/commit/6fd149743cc779fb507374f8262ae7cc9e22fc65)), closes [#81](https://github.com/vascoguita/yapyap/issues/81)
* **appearance:** zoom WhatsApp in 5% steps and remember the level ([#166](https://github.com/vascoguita/yapyap/issues/166)) ([8cfb0eb](https://github.com/vascoguita/yapyap/commit/8cfb0eb530f7734aebc7a108f87add7090ae7e95)), closes [#48](https://github.com/vascoguita/yapyap/issues/48)
* **autostart:** start yapyap at login on windows, macos and linux ([#236](https://github.com/vascoguita/yapyap/issues/236)) ([af3e18c](https://github.com/vascoguita/yapyap/commit/af3e18cdc220b78f8955abccbed5141dc275ff76)), closes [#65](https://github.com/vascoguita/yapyap/issues/65)
* **badge:** show the unread chat count on the app icon ([#238](https://github.com/vascoguita/yapyap/issues/238)) ([61f7846](https://github.com/vascoguita/yapyap/commit/61f7846992ac818f1f2a0396ca9e4e4e4cb2f38a)), closes [#64](https://github.com/vascoguita/yapyap/issues/64)
* **brand:** add the YapYap app icon with raster exports ([bf2d812](https://github.com/vascoguita/yapyap/commit/bf2d8125d800150eeadd3466e08de8d0f0f14cc4))
* **brand:** visual identity with app icon, palette and brand page ([#131](https://github.com/vascoguita/yapyap/issues/131)) ([089f577](https://github.com/vascoguita/yapyap/commit/089f577bb8173ec8f4eb02d815e781ec4a850284))
* **calls:** keep whatsapp call windows inside their account ([#255](https://github.com/vascoguita/yapyap/issues/255)) ([b182dab](https://github.com/vascoguita/yapyap/commit/b182dab04cc8f0436c517d6758d925f7263ff1c9)), closes [#67](https://github.com/vascoguita/yapyap/issues/67)
* **calls:** let calls use the microphone and camera on every platform ([#285](https://github.com/vascoguita/yapyap/issues/285)) ([2695c8f](https://github.com/vascoguita/yapyap/commit/2695c8f11adb53dfdbddaaa123b901347ec1c12f)), closes [#78](https://github.com/vascoguita/yapyap/issues/78)
* **capture:** screen-sharing picker for Windows, X11 and older macOS ([#162](https://github.com/vascoguita/yapyap/issues/162)) ([a8e8f9a](https://github.com/vascoguita/yapyap/commit/a8e8f9af080dc73376bd3bf42e33c63cc48ac454)), closes [#146](https://github.com/vascoguita/yapyap/issues/146)
* **capture:** show a running screen share, with a way to stop it ([#256](https://github.com/vascoguita/yapyap/issues/256)) ([1822584](https://github.com/vascoguita/yapyap/commit/1822584dc9373391fe5e77d8fbd99b491b7cd090)), closes [#161](https://github.com/vascoguita/yapyap/issues/161)
* **chat:** open a chat with an international number from the account menu ([#215](https://github.com/vascoguita/yapyap/issues/215)) ([7e43580](https://github.com/vascoguita/yapyap/commit/7e4358083a94865ed93857f6d74751c05dcb5836)), closes [#80](https://github.com/vascoguita/yapyap/issues/80)
* **chrome:** serve app chrome from app:// with a typed bridge and an About window ([#148](https://github.com/vascoguita/yapyap/issues/148)) ([83918f0](https://github.com/vascoguita/yapyap/commit/83918f0d4bc25fa4beeea2343ae691c80e0928af)), closes [#30](https://github.com/vascoguita/yapyap/issues/30), [#52](https://github.com/vascoguita/yapyap/issues/52)
* **connectivity:** mark the window offline and reconnect by itself ([#153](https://github.com/vascoguita/yapyap/issues/153)) ([21249d3](https://github.com/vascoguita/yapyap/commit/21249d36cc2078beed209cf81b1f73fc717dcfe5)), closes [#34](https://github.com/vascoguita/yapyap/issues/34)
* **crash:** name crashes by a stable fingerprint and keep crash files bounded ([36119e1](https://github.com/vascoguita/yapyap/commit/36119e1e8193a2370ddf4976ad5761354dd935be))
* **crash:** offer opt-in local crash reports after an unclean exit ([#209](https://github.com/vascoguita/yapyap/issues/209)) ([bfbf387](https://github.com/vascoguita/yapyap/commit/bfbf38793bc23a71633fb40f8fbc544d6ca029c6)), closes [#39](https://github.com/vascoguita/yapyap/issues/39)
* **crash:** record a performance trace from the Help menu, on request ([#309](https://github.com/vascoguita/yapyap/issues/309)) ([574c198](https://github.com/vascoguita/yapyap/commit/574c1988590b3488ae83fa0d2e58f8e3e324fe4f)), closes [#113](https://github.com/vascoguita/yapyap/issues/113)
* **customization:** add custom CSS and JavaScript for advanced users ([#286](https://github.com/vascoguita/yapyap/issues/286)) ([2cdd219](https://github.com/vascoguita/yapyap/commit/2cdd219d3e63fb827a0d68471fd8f6d0c9a19ce6)), closes [#72](https://github.com/vascoguita/yapyap/issues/72)
* **desktop:** minimal hardened app with Electron E2E harness ([#123](https://github.com/vascoguita/yapyap/issues/123)) ([b040975](https://github.com/vascoguita/yapyap/commit/b0409753b8ecfe58afa9fa64b43b52f7f1b3bb6f))
* **desktop:** open a hardened window on WhatsApp Web ([980bd6f](https://github.com/vascoguita/yapyap/commit/980bd6f58eef8c5294c4c3984c025cac5ec0d26f))
* **display:** choose the wayland or x11 display backend on linux ([#208](https://github.com/vascoguita/yapyap/issues/208)) ([f03e885](https://github.com/vascoguita/yapyap/commit/f03e885d1821c6d8a7132753d60dbb660fc7d486)), closes [#41](https://github.com/vascoguita/yapyap/issues/41)
* **downloads:** a Downloads window with progress, pause and resume ([#280](https://github.com/vascoguita/yapyap/issues/280)) ([61ffd2d](https://github.com/vascoguita/yapyap/commit/61ffd2d0a3e64a53fd4e7707725c4bc58f06b27d)), closes [#74](https://github.com/vascoguita/yapyap/issues/74)
* **downloads:** ask where to save, and open what is safe to open ([#278](https://github.com/vascoguita/yapyap/issues/278)) ([c8b53a8](https://github.com/vascoguita/yapyap/commit/c8b53a855a9dfab5fde1b262f8518cb77ece7acc)), closes [#74](https://github.com/vascoguita/yapyap/issues/74)
* **downloads:** choose the folder automatic downloads go to ([#281](https://github.com/vascoguita/yapyap/issues/281)) ([3e7a624](https://github.com/vascoguita/yapyap/commit/3e7a624c507bd63c74c3f3f07ae6fbbfb5bb5990)), closes [#74](https://github.com/vascoguita/yapyap/issues/74)
* **downloads:** save attachments safely into the downloads folder ([#168](https://github.com/vascoguita/yapyap/issues/168)) ([2b121e1](https://github.com/vascoguita/yapyap/commit/2b121e181a1c9aa1f320769489d72c3123a9fb67)), closes [#50](https://github.com/vascoguita/yapyap/issues/50)
* **help:** guide a problem report from review to github ([#264](https://github.com/vascoguita/yapyap/issues/264)) ([081d615](https://github.com/vascoguita/yapyap/commit/081d61518a6497be5b3554dbd9862e90b9b609ab)), closes [#82](https://github.com/vascoguita/yapyap/issues/82)
* **i18n:** take chrome page text from a typed message catalog ([#229](https://github.com/vascoguita/yapyap/issues/229)) ([bf0018d](https://github.com/vascoguita/yapyap/commit/bf0018d92a3ed383a8bcf73dce130390fabe9822)), closes [#55](https://github.com/vascoguita/yapyap/issues/55)
* **i18n:** take main-process text from the message catalog ([#233](https://github.com/vascoguita/yapyap/issues/233)) ([4251beb](https://github.com/vascoguita/yapyap/commit/4251beb2946d4d8a943d87320149aae0bcd9c4a1)), closes [#55](https://github.com/vascoguita/yapyap/issues/55)
* **identity:** present the bundled Chromium as desktop Chrome ([#152](https://github.com/vascoguita/yapyap/issues/152)) ([83fb466](https://github.com/vascoguita/yapyap/commit/83fb466ef1be3c9f612ba85c8121f1efb9c8c793)), closes [#31](https://github.com/vascoguita/yapyap/issues/31)
* **instances:** single-instance lock with validated chat-link forwarding ([#164](https://github.com/vascoguita/yapyap/issues/164)) ([fabeed2](https://github.com/vascoguita/yapyap/commit/fabeed24bf4846efbab53c52e74bdd67400ac123)), closes [#45](https://github.com/vascoguita/yapyap/issues/45)
* **logs:** rotating, redacted local logs and copy diagnostics ([#177](https://github.com/vascoguita/yapyap/issues/177)) ([4571da8](https://github.com/vascoguita/yapyap/commit/4571da8eaa4c142ee63496656cfa50850f8adba4))
* **network:** connect through the system's, no, or a named proxy ([#270](https://github.com/vascoguita/yapyap/issues/270)) ([ff83463](https://github.com/vascoguita/yapyap/commit/ff834631bbebab4817ffbfcbe1e0afd4c36a1aef)), closes [#76](https://github.com/vascoguita/yapyap/issues/76)
* **network:** give an account a proxy of its own ([#284](https://github.com/vascoguita/yapyap/issues/284)) ([dc1d36c](https://github.com/vascoguita/yapyap/commit/dc1d36ccc74fad6a4afe4c4d4776ae6de98ba55e)), closes [#76](https://github.com/vascoguita/yapyap/issues/76)
* **network:** sign in to proxies that ask for a password ([#273](https://github.com/vascoguita/yapyap/issues/273)) ([fa18dfe](https://github.com/vascoguita/yapyap/commit/fa18dfe75f0d75e359f5cc2201ba18d35b139892)), closes [#76](https://github.com/vascoguita/yapyap/issues/76)
* **notifications:** add do not disturb and per-account mute ([#249](https://github.com/vascoguita/yapyap/issues/249)) ([8c52a70](https://github.com/vascoguita/yapyap/commit/8c52a703a3978dc1b21de0c3b1106f144412d151)), closes [#61](https://github.com/vascoguita/yapyap/issues/61)
* **notifications:** let users hide the sender and text of notifications ([#248](https://github.com/vascoguita/yapyap/issues/248)) ([b2fdc93](https://github.com/vascoguita/yapyap/commit/b2fdc93f83e763d2ad9ac6f99f871daa437a3354)), closes [#62](https://github.com/vascoguita/yapyap/issues/62)
* **notifications:** reply from a notification into the chat's message box ([#257](https://github.com/vascoguita/yapyap/issues/257)) ([6870919](https://github.com/vascoguita/yapyap/commit/68709195dcf450cd6f2a949068fecf91b2340546)), closes [#60](https://github.com/vascoguita/yapyap/issues/60)
* **notifications:** show whatsapp notifications as system notifications ([#246](https://github.com/vascoguita/yapyap/issues/246)) ([c26f4fe](https://github.com/vascoguita/yapyap/commit/c26f4feeaf047a19afb33c4d50cecd5bb22181e1)), closes [#59](https://github.com/vascoguita/yapyap/issues/59)
* **packaging:** apt and dnf repositories at packages.guita.org, served from GitHub Releases ([#348](https://github.com/vascoguita/yapyap/issues/348)) ([ce5e822](https://github.com/vascoguita/yapyap/commit/ce5e82290cbcec9e0bf6059ab3d5201df535e56c))
* **packaging:** build the pacman package and plan its signed repository ([2b1a294](https://github.com/vascoguita/yapyap/commit/2b1a2941f7212ca8119b3783a7e9e61147a26876))
* **packaging:** generate the yapyap-bin PKGBUILD for betas too, with a pacman-ordered version ([a7f2187](https://github.com/vascoguita/yapyap/commit/a7f2187642e3c005ba3afe88f63fc4d3214d38c2))
* **packaging:** signed pacman repository on packages.guita.org ([#353](https://github.com/vascoguita/yapyap/issues/353)) ([95af8d5](https://github.com/vascoguita/yapyap/commit/95af8d506747ec1434ec74a28d31d40d037d77bc))
* **plugin-sign:** decide plugin trust, pin keys and check install integrity ([#222](https://github.com/vascoguita/yapyap/issues/222)) ([5ff850c](https://github.com/vascoguita/yapyap/commit/5ff850c9700168aba79741240547ebd98262505c)), closes [#90](https://github.com/vascoguita/yapyap/issues/90)
* **plugin-sign:** pack a signed plugin folder into an installable archive ([65bb666](https://github.com/vascoguita/yapyap/commit/65bb6667768937967255f64707913ae3fa2814ec))
* **plugin-sign:** read plugin archives in memory within safe limits ([#225](https://github.com/vascoguita/yapyap/issues/225)) ([a2c2410](https://github.com/vascoguita/yapyap/commit/a2c241051dc5c4db130a7df63261746ecb2d676e)), closes [#91](https://github.com/vascoguita/yapyap/issues/91)
* **plugin-sign:** sign and verify plugin folders with ed25519 ([#219](https://github.com/vascoguita/yapyap/issues/219)) ([93409e8](https://github.com/vascoguita/yapyap/commit/93409e8a16dec301a7e5c958d66fd3b8f880e183)), closes [#89](https://github.com/vascoguita/yapyap/issues/89)
* **plugins:** add Greeter, an example plugin that drafts a chosen greeting ([812107f](https://github.com/vascoguita/yapyap/commit/812107f7ae3e0ff70770338d19414d63cf952d11))
* **plugins:** add plugins' composer actions and context-menu items to right clicks ([#304](https://github.com/vascoguita/yapyap/issues/304)) ([c137620](https://github.com/vascoguita/yapyap/commit/c137620e335b4eabf2ac2f2202cb167a2c5904c4))
* **plugins:** ask before installing a plugin, and list installed ones ([#254](https://github.com/vascoguita/yapyap/issues/254)) ([0d2542e](https://github.com/vascoguita/yapyap/commit/0d2542e4e73dfd9ede2bf597857828f285eacff7)), closes [#91](https://github.com/vascoguita/yapyap/issues/91)
* **plugins:** connect each plugin over one checked MessagePort ([#293](https://github.com/vascoguita/yapyap/issues/293)) ([a99b68f](https://github.com/vascoguita/yapyap/commit/a99b68f0ab62d192ab7aad15045b5aff24576aea)), closes [#93](https://github.com/vascoguita/yapyap/issues/93)
* **plugins:** keep each plugin's secrets with safeStorage ([#290](https://github.com/vascoguita/yapyap/issues/290)) ([db882ef](https://github.com/vascoguita/yapyap/commit/db882ef6781e3c72609764cbbfa2d554e283e872)), closes [#96](https://github.com/vascoguita/yapyap/issues/96)
* **plugins:** let plugins put drafts in the open chat ([#297](https://github.com/vascoguita/yapyap/issues/297)) ([01ece52](https://github.com/vascoguita/yapyap/commit/01ece52349171302bc562f18846db9eb30640cce))
* **plugins:** let plugins reach only the hosts the user allowed ([#294](https://github.com/vascoguita/yapyap/issues/294)) ([915a30e](https://github.com/vascoguita/yapyap/commit/915a30ed69e71d4b4e533d9810cd34b29528814b)), closes [#95](https://github.com/vascoguita/yapyap/issues/95)
* **plugins:** let plugins reach servers on this computer with a grant of their own ([#320](https://github.com/vascoguita/yapyap/issues/320)) ([16bd56a](https://github.com/vascoguita/yapyap/commit/16bd56ae5c3610d129d50670d378f9a1d5ef8e8a))
* **plugins:** let plugins read the draft with a grant of its own, and replace it ([#318](https://github.com/vascoguita/yapyap/issues/318)) ([7ecd68d](https://github.com/vascoguita/yapyap/commit/7ecd68d5143f941259844d56b5e200258d551f14))
* **plugins:** let plugins read the open chat, as many messages as the user allows ([#306](https://github.com/vascoguita/yapyap/issues/306)) ([8f38bb7](https://github.com/vascoguita/yapyap/commit/8f38bb7f2473ae4d62ca0650653a153c834a2cfd))
* **plugins:** let the user take back any plugin grant, account by account ([#298](https://github.com/vascoguita/yapyap/issues/298)) ([707fe1e](https://github.com/vascoguita/yapyap/commit/707fe1e297fcafe32f0599de942c734823217f88)), closes [#94](https://github.com/vascoguita/yapyap/issues/94)
* **plugins:** open a plugin's panel in a window titled with its name ([#305](https://github.com/vascoguita/yapyap/issues/305)) ([a9f5ea7](https://github.com/vascoguita/yapyap/commit/a9f5ea7087be6ee0461ac34841e0bb0e5b1d254e)), closes [#98](https://github.com/vascoguita/yapyap/issues/98)
* **plugins:** remove a plugin and everything it kept ([#333](https://github.com/vascoguita/yapyap/issues/333)) ([e9f6e33](https://github.com/vascoguita/yapyap/commit/e9f6e33dfe4affee2c5e9ae5939a48a1328d0d4f))
* **plugins:** render a plugin's settings form and let it read the values ([#300](https://github.com/vascoguita/yapyap/issues/300)) ([a31e078](https://github.com/vascoguita/yapyap/commit/a31e0786ddae70ec59f7125ffec77d11109b7731))
* **plugins:** restart plugins that use too much, and stop repeat offenders ([#292](https://github.com/vascoguita/yapyap/issues/292)) ([c0a4262](https://github.com/vascoguita/yapyap/commit/c0a42626e8c02eebfd3c8f53e2908f8a4b33d6c2)), closes [#97](https://github.com/vascoguita/yapyap/issues/97)
* **plugins:** run each installed plugin in a hidden sandboxed window ([#288](https://github.com/vascoguita/yapyap/issues/288)) ([70d0494](https://github.com/vascoguita/yapyap/commit/70d049487598435e19223a79a5f3db13e297687e)), closes [#92](https://github.com/vascoguita/yapyap/issues/92)
* **plugins:** run plugin commands from the menu ([#299](https://github.com/vascoguita/yapyap/issues/299)) ([6c4b7ff](https://github.com/vascoguita/yapyap/commit/6c4b7ffa295f4ccd024d7cffa57dd65e46c655e9))
* **plugins:** serve the key-value storage API to plugins ([#303](https://github.com/vascoguita/yapyap/issues/303)) ([5a789c8](https://github.com/vascoguita/yapyap/commit/5a789c86cbb72d456394a79ed3744a7de129e2c0))
* **plugins:** serve the key-value storage API to plugins holding storage:local ([23d923d](https://github.com/vascoguita/yapyap/commit/23d923d5269df985b4bc4c2c21bb865da5a359c5)), closes [#301](https://github.com/vascoguita/yapyap/issues/301)
* **plugins:** show what each plugin asked YapYap to do ([#291](https://github.com/vascoguita/yapyap/issues/291)) ([472217b](https://github.com/vascoguita/yapyap/commit/472217bed95ed41096b8cf43b665d23ea555d435)), closes [#99](https://github.com/vascoguita/yapyap/issues/99)
* **plugins:** store verified plugins and diff update approvals ([#237](https://github.com/vascoguita/yapyap/issues/237)) ([956cd9c](https://github.com/vascoguita/yapyap/commit/956cd9c6b7daa0547ddf66e10c73d3307f63bea6)), closes [#91](https://github.com/vascoguita/yapyap/issues/91)
* **privacy:** blur whatsapp behind a privacy screen ([#259](https://github.com/vascoguita/yapyap/issues/259)) ([0a56571](https://github.com/vascoguita/yapyap/commit/0a56571bab4a7485a5457dab026047db7e915609)), closes [#85](https://github.com/vascoguita/yapyap/issues/85)
* **privacy:** keep chats unread while yapyap is hidden ([#218](https://github.com/vascoguita/yapyap/issues/218)) ([a96f156](https://github.com/vascoguita/yapyap/commit/a96f15682ed03aa400cd7772baaf03fdda5964b9)), closes [#66](https://github.com/vascoguita/yapyap/issues/66)
* **recovery:** clear cache or reset the WhatsApp session from the Account menu ([#163](https://github.com/vascoguita/yapyap/issues/163)) ([ac6123a](https://github.com/vascoguita/yapyap/commit/ac6123a9d66a2fe6a640e618f620f53b3a6d8d3f)), closes [#36](https://github.com/vascoguita/yapyap/issues/36)
* **recovery:** graphics safe mode and hardware video decoding setting ([#159](https://github.com/vascoguita/yapyap/issues/159)) ([9faea62](https://github.com/vascoguita/yapyap/commit/9faea629447153cd2c0a4836e5f2ea72b8b05060)), closes [#40](https://github.com/vascoguita/yapyap/issues/40)
* **recovery:** reload crashed or hung renderers and fall back to safe graphics ([#154](https://github.com/vascoguita/yapyap/issues/154)) ([9d27f6f](https://github.com/vascoguita/yapyap/commit/9d27f6f65f6a29fad60430bfc15cd3d89f8cf74a)), closes [#35](https://github.com/vascoguita/yapyap/issues/35)
* **recovery:** reload the whatsapp renderer when it outgrows its memory limit ([#213](https://github.com/vascoguita/yapyap/issues/213)) ([46d15c3](https://github.com/vascoguita/yapyap/commit/46d15c30a47d56699e33a008c330ca8e165500cd)), closes [#37](https://github.com/vascoguita/yapyap/issues/37)
* **recovery:** show a recovery screen instead of a blank window ([#149](https://github.com/vascoguita/yapyap/issues/149)) ([d9b19cc](https://github.com/vascoguita/yapyap/commit/d9b19cc4159aaf1b877516ee3ac8295924d4e65e)), closes [#33](https://github.com/vascoguita/yapyap/issues/33)
* **reliability:** set the disk cache size and memory limit per page ([#265](https://github.com/vascoguita/yapyap/issues/265)) ([dbf41a8](https://github.com/vascoguita/yapyap/commit/dbf41a866918b36e0780482602a7d91f3c2b931d)), closes [#83](https://github.com/vascoguita/yapyap/issues/83)
* **sdk:** define the plugin manifest schema and the typed host api ([#220](https://github.com/vascoguita/yapyap/issues/220)) ([3c4a1f0](https://github.com/vascoguita/yapyap/commit/3c4a1f0f3800e8e4418982a1116c04528c223319)), closes [#88](https://github.com/vascoguita/yapyap/issues/88)
* **security:** create every window through one hardened factory ([#144](https://github.com/vascoguita/yapyap/issues/144)) ([e9a7453](https://github.com/vascoguita/yapyap/commit/e9a74534ee718812da572036f735836a050408cc)), closes [#27](https://github.com/vascoguita/yapyap/issues/27)
* **security:** deny-by-default permissions with per-zone allowlists ([#147](https://github.com/vascoguita/yapyap/issues/147)) ([7d9f903](https://github.com/vascoguita/yapyap/commit/7d9f903dbf4c5b403dce2fbcb8ed483114023931)), closes [#29](https://github.com/vascoguita/yapyap/issues/29)
* **security:** route every link through one navigation policy ([#145](https://github.com/vascoguita/yapyap/issues/145)) ([25c60d3](https://github.com/vascoguita/yapyap/commit/25c60d32f8073b2b659dc5f5a6fbe7d28b06e8f1)), closes [#28](https://github.com/vascoguita/yapyap/issues/28)
* **settings:** export settings to a file and import them back ([#187](https://github.com/vascoguita/yapyap/issues/187)) ([99fac15](https://github.com/vascoguita/yapyap/commit/99fac1559b474bad70cf2cae565131b18c2934d5)), closes [#43](https://github.com/vascoguita/yapyap/issues/43)
* **settings:** keyboard-accessible settings window with restart notice ([#158](https://github.com/vascoguita/yapyap/issues/158)) ([8126cbb](https://github.com/vascoguita/yapyap/commit/8126cbbfc50af39d29e8e96abd9fbda87d74d3cf)), closes [#44](https://github.com/vascoguita/yapyap/issues/44)
* **settings:** versioned, self-repairing settings store ([#157](https://github.com/vascoguita/yapyap/issues/157)) ([03070c4](https://github.com/vascoguita/yapyap/commit/03070c421891dc7652f0b30cf6bd9f74d8e78a17)), closes [#42](https://github.com/vascoguita/yapyap/issues/42)
* **shortcuts:** change any shortcut, and refuse keys already in use ([#282](https://github.com/vascoguita/yapyap/issues/282)) ([2d8626a](https://github.com/vascoguita/yapyap/commit/2d8626a263a633ba049ab61a63b11e94fa1ed7b2)), closes [#75](https://github.com/vascoguita/yapyap/issues/75)
* **shortcuts:** one table of shortcuts, and a window that lists them ([#274](https://github.com/vascoguita/yapyap/issues/274)) ([e5d89b7](https://github.com/vascoguita/yapyap/commit/e5d89b7be722ae40097d89b43414510ae87c2645)), closes [#75](https://github.com/vascoguita/yapyap/issues/75)
* **shortcuts:** show or hide YapYap from any app ([#283](https://github.com/vascoguita/yapyap/issues/283)) ([478703e](https://github.com/vascoguita/yapyap/commit/478703ed946e3a294a27a62fcf2f089dbe960b29)), closes [#75](https://github.com/vascoguita/yapyap/issues/75)
* **spelling:** a context menu with spelling suggestions, off until the user opts in ([#271](https://github.com/vascoguita/yapyap/issues/271)) ([c684c12](https://github.com/vascoguita/yapyap/commit/c684c12759c9bbadd1560e9f92d4a8ae1a6dc5ba)), closes [#73](https://github.com/vascoguita/yapyap/issues/73)
* **spelling:** pick spelling languages from a searchable list ([#272](https://github.com/vascoguita/yapyap/issues/272)) ([0fa8914](https://github.com/vascoguita/yapyap/commit/0fa8914c7c5914e5186a487d290ca4fd1c2fe7ef)), closes [#73](https://github.com/vascoguita/yapyap/issues/73)
* **sponsors:** link github sponsors from the repo, site and about window ([a0b4a1a](https://github.com/vascoguita/yapyap/commit/a0b4a1a35d40ca73197e088a9abdda2865442790)), closes [#196](https://github.com/vascoguita/yapyap/issues/196)
* **sponsors:** link GitHub Sponsors from the repo, site and About window ([#198](https://github.com/vascoguita/yapyap/issues/198)) ([1bdd41a](https://github.com/vascoguita/yapyap/commit/1bdd41af5be5f1e82a28e2baed79fdae2d35a828))
* **tray:** keep yapyap in the tray, start minimized and close to the tray ([#230](https://github.com/vascoguita/yapyap/issues/230)) ([8a22256](https://github.com/vascoguita/yapyap/commit/8a22256189da8fe3c995f4c5214b0176a05b01f1)), closes [#65](https://github.com/vascoguita/yapyap/issues/65)
* **tray:** offer a one-color tray icon that follows the panel ([#253](https://github.com/vascoguita/yapyap/issues/253)) ([43a166c](https://github.com/vascoguita/yapyap/commit/43a166cb8a4d75055565d03d02a626251b9ae25d)), closes [#63](https://github.com/vascoguita/yapyap/issues/63)
* **tray:** show unread chats and switch accounts from the tray ([#245](https://github.com/vascoguita/yapyap/issues/245)) ([a0cb345](https://github.com/vascoguita/yapyap/commit/a0cb345b8d09eb7f53a477c2b904f2f621868ee6)), closes [#63](https://github.com/vascoguita/yapyap/issues/63)
* **updates:** decide the update policy from the install channel and evidence ([#214](https://github.com/vascoguita/yapyap/issues/214)) ([aefca63](https://github.com/vascoguita/yapyap/commit/aefca6368ad5ce408e0921d91aaa1c8f33f53eaa)), closes [#68](https://github.com/vascoguita/yapyap/issues/68)
* **updates:** let testers get beta updates ([#239](https://github.com/vascoguita/yapyap/issues/239)) ([1c7dc7c](https://github.com/vascoguita/yapyap/commit/1c7dc7c49b0292a719b6c83ed19cf22929795bf2)), closes [#184](https://github.com/vascoguita/yapyap/issues/184)
* **updates:** tell portable builds about new releases ([#221](https://github.com/vascoguita/yapyap/issues/221)) ([ee9d95f](https://github.com/vascoguita/yapyap/commit/ee9d95f81ccd005cc736df52bc096cbc0b64e3a5)), closes [#70](https://github.com/vascoguita/yapyap/issues/70)
* **updates:** update appimage, installer and signed macos builds themselves ([#226](https://github.com/vascoguita/yapyap/issues/226)) ([1b344a5](https://github.com/vascoguita/yapyap/commit/1b344a5bbbf7bbf9bcdd2d17731c7a10443ab1bf)), closes [#69](https://github.com/vascoguita/yapyap/issues/69)
* **welcome:** greet the first launch with a short, skippable welcome ([#261](https://github.com/vascoguita/yapyap/issues/261)) ([ffb1953](https://github.com/vascoguita/yapyap/commit/ffb1953d67f8ab14394c70fdcffe305d4b5e939d)), closes [#84](https://github.com/vascoguita/yapyap/issues/84)
* **window:** restore window state, orderly shutdown and an auto-hiding menu bar ([#165](https://github.com/vascoguita/yapyap/issues/165)) ([1d6cb23](https://github.com/vascoguita/yapyap/commit/1d6cb230ed861df345dc9b7b72fa1aa6e9bc2cd9)), closes [#46](https://github.com/vascoguita/yapyap/issues/46)


### Bug Fixes

* **accounts:** label the account proxy field Proxy ([aa465b5](https://github.com/vascoguita/yapyap/commit/aa465b506201085ab2f3056803e7732d761c215e))
* **adapter:** select the draft in the page as it is focused, so replacing it never appends ([#331](https://github.com/vascoguita/yapyap/issues/331)) ([b7ada3e](https://github.com/vascoguita/yapyap/commit/b7ada3e1b9559157ee54f2057bed25199e8c558e))
* **build:** make Windows arm64 installers extract their executables ([5185cd5](https://github.com/vascoguita/yapyap/commit/5185cd5526eca6add83e1abd9adfe9656f7dde0c))
* **capture:** back off longer before giving up on an empty source list ([5376a82](https://github.com/vascoguita/yapyap/commit/5376a82c47a4b9dc8b8d3589e12e93dbf2d521be))
* **capture:** explain an empty source list and decouple cancel tests from it ([71c96d9](https://github.com/vascoguita/yapyap/commit/71c96d9db898e8c1cad47c7ddd8e8caf43a28fe6))
* **capture:** list screens and windows separately in the picker ([#181](https://github.com/vascoguita/yapyap/issues/181)) ([65c5ae0](https://github.com/vascoguita/yapyap/commit/65c5ae05785c574d1c2ca79f4adb14f075501204)), closes [#180](https://github.com/vascoguita/yapyap/issues/180)
* **capture:** quit cleanly with the picker open, and retry an empty source list ([a5175ef](https://github.com/vascoguita/yapyap/commit/a5175ef42879b4e72204b5b8719ff23ffe67d38b))
* **ci:** export signing variables only when a release has the secret ([#156](https://github.com/vascoguita/yapyap/issues/156)) ([05063f5](https://github.com/vascoguita/yapyap/commit/05063f5386d04704b2925ae274b2c3dff047b21e)), closes [#155](https://github.com/vascoguita/yapyap/issues/155)
* clear the sonarqube cloud backlog ([a63683a](https://github.com/vascoguita/yapyap/commit/a63683a4d7ce922a263812b5e39c84a4a1c72812)), closes [#185](https://github.com/vascoguita/yapyap/issues/185)
* clear the SonarQube Cloud backlog ([#195](https://github.com/vascoguita/yapyap/issues/195)) ([4c5ea6e](https://github.com/vascoguita/yapyap/commit/4c5ea6eb47202b0a75e752a12a83790796af9179))
* **deps:** drop sprintf-js from the build toolchain ([#139](https://github.com/vascoguita/yapyap/issues/139)) ([6d04a93](https://github.com/vascoguita/yapyap/commit/6d04a93ddd69accdec43e7e9b87e52ca3ab5053d)), closes [#135](https://github.com/vascoguita/yapyap/issues/135)
* **deps:** update electron to 44.9.3 for GHSA-jr5w-w6x2-84p9 ([#263](https://github.com/vascoguita/yapyap/issues/263)) ([8d6c297](https://github.com/vascoguita/yapyap/commit/8d6c2977d8ad70203bfde4df099d505d3d260c5f)), closes [#262](https://github.com/vascoguita/yapyap/issues/262)
* **deps:** update happy-dom to 21.0.4 ([12a8003](https://github.com/vascoguita/yapyap/commit/12a80032678d705750c91994522618bd3e89a821)), closes [#268](https://github.com/vascoguita/yapyap/issues/268)
* **deps:** update happy-dom to 21.0.4, and fix two E2E races ([#269](https://github.com/vascoguita/yapyap/issues/269)) ([105fded](https://github.com/vascoguita/yapyap/commit/105fdedb7e88e6c91c96ee269f780f762c379098))
* **desktop:** show the window even if ready-to-show never fires ([ce6c5e0](https://github.com/vascoguita/yapyap/commit/ce6c5e0564374e77f8feb39ff38b1c2cdfa03733))
* **links:** route a popup navigation that windows never reports as will-navigate ([002f10d](https://github.com/vascoguita/yapyap/commit/002f10df5a9d28af831f739ef509bfa3f7d3de7b)), closes [#188](https://github.com/vascoguita/yapyap/issues/188)
* **links:** route a popup navigation that Windows never reports as will-navigate ([#189](https://github.com/vascoguita/yapyap/issues/189)) ([e5655bf](https://github.com/vascoguita/yapyap/commit/e5655bf3b07e4fe66776c03e38a6900c24c5694b))
* **links:** route a popup that navigated before its listeners existed ([#192](https://github.com/vascoguita/yapyap/issues/192)) ([3d8a190](https://github.com/vascoguita/yapyap/commit/3d8a190e75c8655cb597fc9fa03348b09bd31ed0)), closes [#188](https://github.com/vascoguita/yapyap/issues/188)
* **lint:** lint and format scripts/src/release ([fbda1e7](https://github.com/vascoguita/yapyap/commit/fbda1e76c9be632c223f72b86cf3f234a30aa27e)), closes [#185](https://github.com/vascoguita/yapyap/issues/185)
* **logs:** count bytes written instead of checking the file's size ([78b3ce1](https://github.com/vascoguita/yapyap/commit/78b3ce16360d640a8d953991ffa211d15af59de4))
* **logs:** size and rotate the log file without a check-then-use race ([bc12490](https://github.com/vascoguita/yapyap/commit/bc12490230baec78179dc0797bd162333bf982ed))
* **packaging:** build and sign the package site with one script the test runs too ([#349](https://github.com/vascoguita/yapyap/issues/349)) ([3ed4760](https://github.com/vascoguita/yapyap/commit/3ed4760538244783648e914515f5a83924f7178f))
* **packaging:** build the package site with docker where the key import used it ([#351](https://github.com/vascoguita/yapyap/issues/351)) ([a885790](https://github.com/vascoguita/yapyap/commit/a88579004f852e030c21f1cc2c076b0c0494ccc0))
* **packaging:** deploy the package site with a pinned wrangler outside the workspace ([#352](https://github.com/vascoguita/yapyap/issues/352)) ([100fb5c](https://github.com/vascoguita/yapyap/commit/100fb5c44e45a2309a225ea977455effed5a4359))
* **plugins:** escape the entry's path fully in the plugin bootstrap ([48d7f7b](https://github.com/vascoguita/yapyap/commit/48d7f7b37e19bff221c1470d78b74f0b0544ed8f))
* **plugins:** list the plugins again in an open Plugins window when they change ([#343](https://github.com/vascoguita/yapyap/issues/343)) ([5f45c25](https://github.com/vascoguita/yapyap/commit/5f45c2566b9812c8bce074bb11d9dcf02d71fda6))
* **plugins:** measure a plugin's CPU against one core ([1153b5a](https://github.com/vascoguita/yapyap/commit/1153b5a77ae93374fc412e86486daba455d78d66))
* **privacy:** stop Chromium fetching spelling dictionaries, and prove no telemetry ([#170](https://github.com/vascoguita/yapyap/issues/170)) ([aed843d](https://github.com/vascoguita/yapyap/commit/aed843d33e76e8fb82ac569cefeb27b238f7564e)), closes [#54](https://github.com/vascoguita/yapyap/issues/54)
* **release:** start versioning at 0.1.0 ([#127](https://github.com/vascoguita/yapyap/issues/127)) ([4d0b388](https://github.com/vascoguita/yapyap/commit/4d0b388fc9e9406433f8472ee4fae577a7014367))
* **scripts:** avoid parameter properties so Node can strip types ([b45c328](https://github.com/vascoguita/yapyap/commit/b45c3287ff4fc06b47ba041376671d60816b735b))
* **scripts:** evaluate SPDX license expressions with operator precedence ([e42ecfa](https://github.com/vascoguita/yapyap/commit/e42ecfafb78ff62ffcb599a3a1359f2515016af9))
* **scripts:** reject license exceptions that are operators or parentheses ([0814aaf](https://github.com/vascoguita/yapyap/commit/0814aaf023a5e1f1bd98b09224134a110727a4ae)), closes [#136](https://github.com/vascoguita/yapyap/issues/136)
* **scripts:** throw a TypeError when github returns no pull request url ([c0dd8b2](https://github.com/vascoguita/yapyap/commit/c0dd8b28a2394d5a34728f3ad28814f3b3ab0eaa))
* **security:** refuse to start without Chromium's sandbox, and explain why ([#171](https://github.com/vascoguita/yapyap/issues/171)) ([43a8b1c](https://github.com/vascoguita/yapyap/commit/43a8b1cf181b20b891e8b719fdf2e83b4e03e294))
* **settings:** fit the backup section in the window and space it like the others ([d9cf8d8](https://github.com/vascoguita/yapyap/commit/d9cf8d8d4b254091e6efaedcc7827370f077abb4))
* **window:** ask the window, trusting hide events over its answer ([475c56d](https://github.com/vascoguita/yapyap/commit/475c56df916656357478eccf8be66e49f70607b2))
* **window:** follow window visibility from its events ([#251](https://github.com/vascoguita/yapyap/issues/251)) ([7ce8002](https://github.com/vascoguita/yapyap/commit/7ce80022bda661d4fb1c75dcd71507177baecfed))
* **window:** keep the app menu out of chrome windows, and size-check against a fresh launch ([8eec7fa](https://github.com/vascoguita/yapyap/commit/8eec7fa2fc7d3c6ced1959531724703a047066b3))


### Performance

* **bench:** budget memory growth and main-process CPU while YapYap is in use ([#337](https://github.com/vascoguita/yapyap/issues/337)) ([5495d08](https://github.com/vascoguita/yapyap/commit/5495d08367e504570d859d2708175cff5a6884cc))
* **bench:** measure what each account costs in memory and a hidden one in CPU ([#310](https://github.com/vascoguita/yapyap/issues/310)) ([f438e3b](https://github.com/vascoguita/yapyap/commit/f438e3b72f196d9dc61f35f759034435b6530cde))
* **bench:** set per-account budgets from the first CI measurements ([d80fa48](https://github.com/vascoguita/yapyap/commit/d80fa48337915f1dba05500d6760e0f62c9fd05b))
