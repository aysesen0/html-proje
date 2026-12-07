https://drive.google.com/drive/folders/19eyNY9ZcPIGqIZkrQoeBRKu7Sw2UFE9V
PinBoard, görselleri ve pinleri panolar halinde düzenlemeye yönelik geliştirilen bir web projesidir,istemci taraflı web teknolojileri (HTML, CSS, JavaScript) ile geliştirildiği için harici sunucu veya veritabanı kurulumu gerektirmez bunun yerine tarayıcının yerel depolama alanı olan localStorage kullanılmaktadır.
proje klasoru VS code'da live server eklentisi kuruluysa index.html üzerinden open with live server seçeneğiyle açılır .

5.hafta özet
Açılır pano listesine yeni bir pano adını aynısı yoksa ve + Yeni Pano seçeneğinin hemen önüne ekleyen secenegePanoEkle fonksiyonunu yazdım.
Sayfa açıldığında veya yenilendiğinde kayıtlı pinlerdeki pano adlarını genel hariç otomatik olarak açılır menüye yükleyen kayitliPanolarıYukle fonksiyonunu ekleyip sayfa yüklenirken çalışır.

6.hafta özet
Pano seçimine göre çalışan yapıyı kurdum; kullanıcının seçtiği panoya göre ilgili alanları yönettim ve yeni pano seçeneği tercih edildiğinde yeni pano adı giriş alanını görünür hale getirdim. Ayrıca pin oluşturma sürecini tamamladım; form üzerinden girilen başlık, pano ve görsel bilgilerini doğrulayıp localStorage yapısına kaydettim ve oluşturulan pinleri arayüzde kartlar halinde dinamik olarak listeledim