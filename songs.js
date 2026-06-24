// Spotify-like Songs Database
const RAW_URLS = [
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246245/Theekkoluthi_From_Bison_tsolex.flac",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246228/Yogi_B_Natchatra_-_Madai_Thiranthu_featurin_Mista_G_fok5ti.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246225/Unnaal-Unnaal_ma4ezw.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246224/Yennodu-Vaa-Vaa_e4ehex.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246222/Yennai_Izhukkuthadi_ekax5f.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246221/Yaaro-Yaaro_jrv71l.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246220/Veyyon-Silli-MassTamilan.io_upav5u.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246220/Yendi_Vittu_Pona_t8nuwc.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246215/Yedi_x_Golden_Sparrow_adkr6u.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246214/Yaarenna-Sonnalum-MassTamilan.fm_mxsyha.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246214/Yaar-Azhaippadhu-MassTamilan.fm_tdlwil.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246211/Whistle_Podu_Theatrical_ytrups.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246209/Whistle_Podu_yvyw0r.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246204/Vethalaiya-Potendi-MassTamilan.fm_kba3dn.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246202/Thottu-Thottu-MassTamilan.com_l2pncn.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246201/Theeratha-Vilayattu-Pillai_hzy5lx.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246201/VETRIVEL_um8ala.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246198/Very-Very-Bad-MassTamilan.org_vfpblz.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246195/Veesum-Kaathodathan_r07ih2.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246195/Verithanam-MassTamilan.io_treslh.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246191/Verappa-MassTamilan.dev_yy2klp.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246189/Veeran-Thiruvizha-MassTamilan.dev_wdepcb.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246186/Vaada-Vaa-Machi_eadfbv.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246185/Vazhithunaiye_yfnmur.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246182/Vandha-Edam-MassTamilan.dev_ftjmqh.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246178/Vaathi-Raid-MassTamilan.io_x2566a.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246174/Vaanam_rrrjch.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246171/Ussumu-Laresay_hyyhoe.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246168/Udhungada_Sangu_pkkxd2.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246167/Unstoppable_-_320Kbps-_Mr-Jat.in_ofbxh6.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246163/Unna-Nenachadhum-MassTamilan.dev_whleqo.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246160/Thumbakki-Thummbai-MassTamilan.com_bscb8a.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246157/Thirunelveli_Alvada_law732.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246156/The_One_zmsylz.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246156/Thotta-Power_ao70bw.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246153/Thangachi-Song-MassTamilan.com_ugewyb.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246152/Thillalangadi-Lady-MassTamilan.fm_cd19ta.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246150/The-Kid-LAROI-STAY-ft-Justin-Bieber-_HipHopKit.com_elu6uh.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246149/The-OG-Thug-MassTamilan.dev_nfvvv5.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246147/Theekuchi-MassTamilan.dev_qlqfyo.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246146/Theekkoluthi-MassTamilan.dev_zp8f1d.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246143/Soorayaatam-MassTamilan.fm_otdutd.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246142/Thangamey-MassTamilan.io_jm5w44.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246138/Takkaru-Takkaru-MassTamilan.dev_ji2u2o.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246137/Seval-Kodi-MassTamilan.fm_yq7y14.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246136/Tak-Bak-Nee-Takkunu-Paatha_d1q4rd.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246136/Shape_Of_You_PenduJatt.Com.Se_lcuira.mp4",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246135/Sonna-Puriyathu_uexshi.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246132/So-Baby-MassTamilan.fm_wce3wc.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246132/Soorakkathu_x8rsmx.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246127/Sithira-Puthiri-MassTamilan.dev_umecxn.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246125/Singappenney-MassTamilan.io_xnkmll.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246122/Shake-That_vlpryo.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246121/Sawadeeka-MassTamilan.dev_fqowfr.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246117/Sandhanatha-MassTamilan.com_c1e3sd.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246116/Sathikkadi_hgenmb.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246116/Salambala_wwzilr.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246116/Samajavaragamana---Male-MassTamilan.io_etfy6p.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246109/Retro_Trailer___Suriya___Pooja_Hegde___Karthik_Subbaraj___Santhosh_Narayanan___Latest_Tamil_Trailer_vmtuwv.mp4",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246108/Red-Cardu-MassTamilan.org_bzeqyc.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246108/Run_It_Up_Hanumankind_pagalall.com_k6jvdk.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246106/Ramuloo-Ramulaa-MassTamilan.io_gdy32t.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246105/Pudichiruka-Illa-Pudikalaya-MassTamilan.com_feppi9.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246104/Quit-Pannuda-MassTamilan.io_mfauji.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246104/ReelAudio-27476_zcpl3w.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246103/Ranagalam_gha7wk.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246102/Raayan_Rumble_ijhhqo.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246094/Poyivaa-Nanba-MassTamilan.dev_obp58p.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246094/Raasaathi-Unnai-Kaanatha-Nenjam_wadtts.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246094/Raathu-Raasan-MassTamilan.dev_k0ufh8.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246094/Raavana-Mavandaa-MassTamilan.dev_fnqgrs.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246090/Puli-Urumudhu_wogo5u.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246085/Poraen_Naa_Poraen_b6zyzh.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246085/Po-Urave-MassTamilan.com_ecwf63.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246084/Paiya_Dei_tyi2ku.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246084/Powerhouse-MassTamilan.dev_ilneir.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246081/Poi-Vazhva_ybwavs.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246081/Polakatum-Para-Para-MassTamilan.io_rzzwlu.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246077/Polladha-Boomi-MassTamilan.org_vc1cie.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246076/Piya-Piya_kcdyji.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246076/Paththavaikkum_tatcza.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246070/Pesavey-Pesatha-MassTamilan.dev_ry8vma.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246069/Pathikichu-MassTamilan.dev_vwx6ut.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246069/Paaraa_neruh2.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246068/Para-Para-Sad_fnn3vf.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246064/Para-Para_a2rolc.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246061/Paattu_Paadava_PenduJatt.Com.Se_eqhyse.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246060/Oru-Thuli-MassTamilan.dev_jwc31k.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246058/No-Money-No-Honey_v7gg5w.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246058/Oxygen_ocoxya.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246058/Paarthen_zyk1oq.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246056/Oyyale-Oyyale-MassTamilan.com_d9hapc.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246052/Oru-Naalil---It-All-Comes-Down-To-this_iobwg3.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246051/Nira-MassTamilan.dev_y4whzr.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246049/Og_Sambavam_kifoj8.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246048/On_My_Way_PenduJatt.Com.Se_ryqhhf.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246044/Natpu-MassTamilan.so_oirfw6.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246043/O_Maara_cdr2jp.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246042/Nattu-Saraku_ohbs8h.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246040/Ninaivirukka-MassTamilan.dev_ila0d8.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246037/Nee-Kavithaigala_idb66n.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246037/Namma-Satham-MassTamilan.dev_kecvx3.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246034/Naga-Naga-MassTamilan.com_m22aag.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246029/Naanga-Naalu-Peru-MassTamilan.dev_texxmm.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246027/Naan-Adicha-Thaanga_jx81am.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246024/Naana-Thaana-Veena-Ponaa-MassTamilan.com_j3gvlx.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246024/Naakka_Mukka_lunwvf.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246019/Minnalai_Pidithu_jmlhcg.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246018/Middle-Class-MassTamilan.fm_hxz2dm.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246018/Mazhai-Kuruvi-MassTamilan.com_ld9a8l.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246017/Monica-MassTamilan.dev_gtqrid.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246016/Mona-Gasolina_stuf1g.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246012/Mascara-Pottu_fhhfbr.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246010/Missing-Me-MassTamilan.fm_f7n1md.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246004/Matta_y5iyeb.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246004/Marappadhilai-Nenje-_Additional-Song_-MassTamilan.io_hiypsq.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246003/Marakkuma-Nenjam-MassTamilan.dev_ut1k7y.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246001/Maari_Thara_Local_Here_Comes_Maari_yzhk42.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782246001/Manjanathi-Marathu-Katta_nem9pe.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245999/Manjanathi-Puranam-MassTamilan.fm_ymtay8.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245994/Mallipoo-MassTamilan.dev_vqjkti.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245993/Manasilaayo_ojhgry.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245990/Maamadurai-MassTamilan.dev_y30nf4.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245989/Macha-Kanni_bpxpqb.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245989/Macha_Kanni_bpxpqb.mp3", // Note: filtering duplicates if any
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245987/Machi-Open-The-Bottle_wdkqr8.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245987/Madras-To-Madurai-MassTamilan.fm_v1o6mr.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245986/Levitating_Fitness_Remix_128_BPM_slbmun.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245980/Maanguyile_Poonguyile_Solo_bcj9tq.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245979/Maara-Theme-MassTamilan.io_sqcrew.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245979/Kudi-Vaazhthu_dzebpr.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245979/Kissik_grqlnj.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245978/Maanguyile_Poonguyile_Duet_1_njsggb.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245976/Kutti-Story-MassTamilan.io_kzaucg.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245973/Kuchi_Mittai_oshoxx.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245973/Kathari-Poovazhagi-MassTamilan.org_rd26ia.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245971/Kathi_Mela_Kathi_-_320Kbps-_Mr-Jat.in_i7ra3e.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245969/Koondukkulla_nqhutg.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245968/Kodi-Parakura-Kaalam-MassTamilan.dev_a2zpam.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245967/Kondattam_r1vg8l.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245963/Karuthavanlaam-Galeejaam-MassTamilan.com_yj41ov.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245961/Katchi_Sera_cphtw4.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245806/Kannadi-Poove-MassTamilan.dev_qrikln.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245805/Karuppa-Kooda-Va-MassTamilan.dev_b0nide.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245805/Kannitheevu-Ponna-MassTamilan.com_xrp8za.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245804/Kan-Irrandil_y8mpt1.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245803/Kanmani-Anbodu_iahycf.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245801/Kadhal-Kappal_mn93kz.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245799/Kanimaa-MassTamilan.dev_fjvdmv.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245797/Kadhal-Fail-MassTamilan.dev_pygwbz.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245797/Kaalathukkum-Nee-Venum-MassTamilan.dev_sd8th7.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245796/Kadhalikathey-MassTamilan.com_sc0nb4.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245796/Kaavaalaa-MassTamilan.dev_fbo0wd.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245794/Kaadhal-Yen-Kaadhal_v0fb4c.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245793/Kaathellam-MassTamilan.org_dnilhr.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245793/Kaattu-Payale-MassTamilan.io_klzkpd.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245790/Jinguchaa-MassTamilan.dev_vofvhi.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245790/K_For_Kabaradakkam_km7bnq.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245790/Jai-Sulthan-MassTamilan.io_bvffpe.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245789/Junior_Nithya_-_Stove_Mela_Kadai__Hydr0.org_m3x6yd.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245787/Irumbile-Oru-Idhaiyam_cnoft3.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245787/Iraivaa_fpaerx.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245787/Jingrudha-Dhanga-MassTamilan.dev_vou6g0.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245784/Idicha-Pacharisi_giawtc.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245782/Hey-Mama_aglf8q.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245782/Idhayam-Love-_Megamo-Aval_-MassTamilan.com_yqd4nw.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245782/Hunter_Vantaar_j0lkcb.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245780/Ichu-Ichu-Ichu_lenkwm.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245780/Golden-Sparrow-MassTamilan.dev_jll6sq.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245776/Hey_Raja_Oh_Supernova_iwsasa.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245775/God-Bless-U-MassTamilan.dev_i2gn3q.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245775/God-Mode-MassTamilan.dev_jtz2he.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245774/Engadi-Nee-Ponae-MassTamilan.org_v3ihi2.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245773/Enna-Solla-Pogirai_e6kia5.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245771/Ethir-Neechal_e3i3i6.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245771/Fear_Song_nthfus.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245771/Fire-Song-MassTamilan.dev_c8jfsb.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245769/Entammede_Jimikki_Kammal_h9zdmt.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245767/Enna-Naan-Seiven-MassTamilan.com_cdb1om.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245765/Dua_Lipa_-_Levitating_Featuring_DaBaby_Official_Music_Video_xolqeh.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245765/Edakku-Modakku-MassTamilan.fm_pv2p2s.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245763/Buntu_Vayasu_22_PenduJatt.Com.Se_lgwtgu.mp4",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245762/Chennai-City-Gangsta_n1bac6.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245762/Damkutla_Dumkutla_-_TNPL_Anthem_j67wlo.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245762/Daavudi_etpnfe.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245762/DJ_Music_Mixer_2026_01_09_10_31_08_gywzao.3gp",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245760/Dailamo-Dailamo_qdqlkh.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245760/Clean_Shot_zctnik.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245759/Bittu-Padam-Di_vl4zbx.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245756/Champagini_n1emf0.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245755/Beer-Song-MassTamilan.dev_oqrjpx.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245755/Aathichudi_mhvtjq.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245754/Beep_Song_-_Anirudh_RaviChnader_Simbu_voueke.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245753/Badass-MassTamilan.dev_hyv7bl.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245752/Bagulu_Odayum_Dagulu_Maari_The_Return_of_Maari_r3ojme.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245752/Ambikapathy_yfszxq.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245751/Aye-Aye-Aye-MassTamilan.fm_dwzyse.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245749/Andha-Kanna-Paathaakaa-MassTamilan.io_pvr9wo.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245749/Adiyae-Azhagae_mywoxd.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245749/AUD-20250613-WA0000_muoul8.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245746/Agayam-Theepiditha_jgrpyo.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245744/Alwarpetai-Aaluda_sru9ft.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245743/Adangaatha_Asuran_rvgnv5.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245743/Aathichudi_1_q83ofm.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245739/Adi_Odi_-_Masstamilan_qt6fvy.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245738/Address-Song-Adiye-S.Madhu-MassTamilan.com_nlo5uh.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245736/Aagasam-MassTamilan.io_npktbm.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245736/Aasa_Kooda_zbtj6b.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245735/Aasa_Orave_dum1ak.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782245731/Sarpattaparambarai-Neeya_oli_4K_Video_song_cfhcao.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782270205/Ore_Oru_Oorilae_-_Masstamilan.MY_rhpzho.mp3",
  "https://res.cloudinary.com/dlfzxq8o0/video/upload/v1782304028/Verappa-Extended_kikm8e.mp3"
];

function cleanSongName(url) {
  // Extract filename from URL
  const filename = url.substring(url.lastIndexOf('/') + 1);

  // Remove file extension
  let name = filename.replace(/\.(mp3|flac|mp4|3gp|m4a)$/i, '');

  // Remove 6-character cloudinary hash suffix like _tsolex or -tsolex
  name = name.replace(/_[a-zA-Z0-9]{6}$/, '');
  name = name.replace(/-[a-zA-Z0-9]{6}$/, '');

  // Define site tags to clean up
  const tags = [
    "-MassTamilan.io", "-MassTamilan.dev", "-MassTamilan.com",
    "-MassTamilan.org", "-MassTamilan.fm", "-MassTamilan.so",
    "_PenduJatt.Com.Se", "PenduJatt.Com.Se", "PenduJatt.Com", "PenduJatt",
    "_-_320Kbps-_Mr-Jat.in", "-320Kbps", "320Kbps", "Mr-Jat.in",
    "Mr-Jat", "_-_Mr-Jat.in", "MassTamilan", "Masstamilan", "Featuring_DaBaby_Official_Music_Video"
  ];

  tags.forEach(tag => {
    name = name.replace(new RegExp(tag, 'gi'), '');
  });

  // Replace hyphens and underscores with spaces
  name = name.replace(/[\-_]/g, ' ');

  // Remove multiple spaces
  name = name.replace(/\s+/g, ' ').trim();

  // Custom format specific keywords
  name = name.replace(/featurin Mista G/gi, '(feat. Mista G)');
  name = name.replace(/ft Justin Bieber/gi, '(feat. Justin Bieber)');
  name = name.replace(/STAY ft/gi, 'STAY');

  // Neatly capitalize the words (Title Case)
  const lowercaseWords = ['a', 'an', 'the', 'and', 'but', 'or', 'for', 'nor', 'on', 'at', 'to', 'by', 'of', 'in', 'x', 'from', 'with'];
  const uppercaseWords = ['OG', 'DJ', 'VETRIVEL', 'AUD', 'TNPL', 'BPM', 'K', 'GOAT'];

  let words = name.split(' ');
  words = words.map(w => {
    const wUpper = w.toUpperCase();
    if (uppercaseWords.includes(wUpper)) {
      return wUpper;
    }
    const wLower = w.toLowerCase();
    if (lowercaseWords.includes(wLower)) {
      return wLower;
    }
    // Capitalize first letter
    return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
  });

  let cleaned = words.join(' ');
  if (cleaned.length > 0) {
    cleaned = cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
  }
  return cleaned;
}

function guessArtistAndAlbum(title) {
  let artist = "Various Artists";
  let album = "Tamil Hits";
  const titleLower = title.toLowerCase();

  if (titleLower.includes("levitating")) {
    artist = "Dua Lipa";
    album = "Future Nostalgia";
  } else if (titleLower.includes("stay") || titleLower.includes("justin bieber")) {
    artist = "The Kid LAROI & Justin Bieber";
    album = "F*CK LOVE 3";
  } else if (titleLower.includes("shape of you")) {
    artist = "Ed Sheeran";
    album = "÷ (Divide)";
  } else if (titleLower.includes("unstoppable")) {
    artist = "Sia";
    album = "This Is Acting";
  } else if (titleLower.includes("yogi b") || titleLower.includes("madai thiranthu")) {
    artist = "Yogi B & Natchatra";
    album = "Vallavan";
  } else if (titleLower.includes("hanumankind") || titleLower.includes("run it up")) {
    artist = "Hanumankind";
    album = "Big Dawgs EP";
  } else if (titleLower.includes("whistle podu")) {
    artist = "Anirudh Ravichander";
    album = "The Greatest of All Time";
  } else if (titleLower.includes("katchi sera")) {
    artist = "Sai Abhyankkar";
    album = "Think Indie";
  } else if (titleLower.includes("manasilaayo")) {
    artist = "Anirudh Ravichander";
    album = "Vettaiyan";
  } else if (titleLower.includes("golden sparrow")) {
    artist = "Sublahshini, GV Prakash";
    album = "Nilavuku En Mel Enna Kobam";
  } else if (titleLower.includes("fear song")) {
    artist = "Anirudh Ravichander";
    album = "Devara";
  } else if (titleLower.includes("kaavaalaa")) {
    artist = "Anirudh & Shilpa Rao";
    album = "Jailer";
  } else if (titleLower.includes("singappenney")) {
    artist = "A.R. Rahman";
    album = "Bigil";
  } else if (titleLower.includes("verithanam")) {
    artist = "A.R. Rahman & Vijay";
    album = "Bigil";
  } else if (titleLower.includes("vaathi raid")) {
    artist = "Anirudh Ravichander";
    album = "Master";
  } else if (titleLower.includes("kutti story")) {
    artist = "Anirudh & Vijay";
    album = "Master";
  } else if (titleLower.includes("naakka mukka")) {
    artist = "Vijay Antony";
    album = "Kadhalil Vizhunthen";
  } else if (titleLower.includes("jimikki kammal")) {
    artist = "Shaan Rahman";
    album = "Velipadinte Pusthakam";
  } else if (titleLower.includes("marakkuma nenjam")) {
    artist = "A.R. Rahman";
    album = "Vendhu Thanindhathu Kaadu";
  } else if (titleLower.includes("neeya oli")) {
    artist = "Shan Vincent de Paul, Santhosh Narayanan";
    album = "Sarpatta Parambarai";
  } else if (titleLower.includes("aasa kooda")) {
    artist = "Sai Abhyankkar";
    album = "Aasa Kooda Single";
  } else if (titleLower.includes("vegoni") || titleLower.includes("veyyon silli")) {
    artist = "G.V. Prakash Kumar";
    album = "Soorarai Pottru";
  } else if (titleLower.includes("ethir neechal")) {
    artist = "Anirudh Ravichander";
    album = "Ethir Neechal";
  } else if (titleLower.includes("thangamey")) {
    artist = "Anirudh Ravichander";
    album = "Naanum Rowdy Dhaan";
  } else if (titleLower.includes("adangaatha asuran")) {
    artist = "Dhanush & G.V. Prakash";
    album = "Raayan";
  } else if (titleLower.includes("raayan rumble")) {
    artist = "A.R. Rahman";
    album = "Raayan";
  }

  return { artist, album };
}

function getCategory(title, artist) {
  const titleLower = title.toLowerCase();
  const artistLower = artist.toLowerCase();

  if (artistLower.includes("dua lipa") || artistLower.includes("justin bieber") || artistLower.includes("ed sheeran") || artistLower.includes("sia")) {
    return "International Pop";
  } else if (artistLower.includes("anirudh") || artistLower.includes("rahman") || artistLower.includes("santhosh") || artistLower.includes("vijay antony")) {
    return "Tamil Blockbusters";
  } else if (titleLower.includes("aasa kooda") || titleLower.includes("katchi sera") || artistLower.includes("abhyankkar")) {
    return "Indie Pop";
  } else if (titleLower.includes("devotional") || titleLower.includes("god") || titleLower.includes("sulthan") || titleLower.includes("bless")) {
    return "Devotional";
  } else if (titleLower.includes("remix") || titleLower.includes("mix") || titleLower.includes("dj")) {
    return "Party & Remix";
  } else {
    return "Tamil Melodies & Beats";
  }
}

// Map the raw urls into parsed song objects with clean attributes
const SONGS = RAW_URLS.map((url, index) => {
  const title = cleanSongName(url);
  const { artist, album } = guessArtistAndAlbum(title);
  const category = getCategory(title, artist);

  // We will generate background gradients dynamically. Since we do not have specific custom images,
  // Spotify green, blue, pink, orange, purple gradient covers look extremely premium!
  const coverHue = (index * 45) % 360;

  return {
    id: index + 1,
    title: title,
    artist: artist,
    album: album,
    url: url,
    category: category,
    coverHue: coverHue,
    // default cover using HSL gradient
    cover: `hsla(${coverHue}, 75%, 45%, 1)`,
    duration: "3:30" // Fallback; we will read the real duration dynamically when audio is loaded.
  };
});

// Export it for our other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { SONGS };
}
