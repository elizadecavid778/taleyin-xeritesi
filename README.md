# Taleyin xəritəsi

Real ölkələr və tarixlə strategiya və döyüş oyunu. Brauzerdə açılır, telefona tətbiq kimi quraşdırılır, internetsiz də işləyir.

**Oyna:** https://elizadecavid778.github.io/taleyin-xeritesi/

## Telefona yükləmək

- **Android (Chrome):** linki açın, «Telefona yüklə» düyməsinə basın.
- **iPhone (Safari):** linki açın, «Paylaş», sonra «Ana ekrana əlavə et» seçin.

## Google hesabı və onlayn döyüş

Bunun üçün pulsuz Firebase layihəsi lazımdır:

1. https://console.firebase.google.com ünvanında layihə yaradın.
2. **Authentication → Sign-in method** bölməsində Google girişini açın.
3. **Authentication → Settings → Authorized domains** siyahısına `elizadecavid778.github.io` əlavə edin.
4. **Realtime Database** yaradın və **Rules** bölməsinə `database.rules.json` faylının məzmununu yapışdırın (fayl dəyişəndə yenidən).
5. **Project settings → Your apps** bölməsində veb tətbiq əlavə edin və verilən `firebaseConfig` məlumatını `config.js` faylında `null` yerinə yazın (`databaseURL` də olmalıdır).

`firebaseConfig` gizli deyil, məlumatı baza qaydaları qoruyur.

Firebase olmadan da dostla oynamaq olur: otaq açılanda cihazlar birbaşa bir-birinə qoşulur (`peer.js`, PeerJS 1.5.5, MIT). Ümumi canlı xəritədə başqa oyunçular üçün Firebase lazımdır.

## Mənbələr

Natural Earth (vilayətlər), GeoNames (qəsəbə adları, CC BY 4.0), Historical Basemaps (tarixi sərhədlər, GPL-3.0), Our World in Data, Dünya Bankı, SIPRI. Lisenziya: GPL-3.0.
