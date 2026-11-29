// إعدادات PLAYNEX LIVE — لا حاجة لتعديل التطبيق نفسه.
const CONFIG = {
  repository: "ahmedwjhs-tech/p",
  fallbackVersion: "1.1.0"
};
const $ = id => document.getElementById(id);
$('year').textContent = new Date().getFullYear();
async function prepareDownload(){
  const button=$('download');
  try{
    const response=await fetch(`https://api.github.com/repos/${CONFIG.repository}/releases/latest`,{headers:{Accept:'application/vnd.github+json'},cache:'no-store'});
    if(!response.ok) throw new Error('تعذر الوصول إلى GitHub Releases');
    const release=await response.json();
    const assets=Array.isArray(release.assets)?release.assets:[];
    const apk=assets.find(a=>a.name.toLowerCase()==='base.apk') || assets.find(a=>a.name.toLowerCase().endsWith('.apk'));
    $('version').textContent=(release.tag_name||release.name||CONFIG.fallbackVersion).replace(/^v/i,'');
    if(!apk || !apk.browser_download_url) throw new Error('لم يتم العثور على ملف APK ضمن ملفات آخر إصدار.');
    button.href=apk.browser_download_url;
    button.setAttribute('download',apk.name);
    button.classList.remove('disabled');
    button.removeAttribute('aria-disabled');
    $('download-label').textContent='تحميل التطبيق الآن';
    $('download-sub').textContent=apk.name+' — تنزيل مباشر';
    $('status').textContent='تم العثور على ملف التطبيق الرسمي. اضغط للبدء بالتنزيل.';
    button.addEventListener('click',e=>{if(button.classList.contains('disabled'))e.preventDefault();});
  }catch(error){
    $('version').textContent=CONFIG.fallbackVersion;
    $('download-label').textContent='ملف التحميل غير متاح حالياً';
    $('download-sub').textContent='تحقق من إضافة base.apk أو ملف APK إلى أحدث Release';
    $('status').textContent=error.message+' — لم نضع رابطاً تخمينياً.';
    button.classList.add('disabled');
    button.setAttribute('aria-disabled','true');
    button.href='#';
  }
}
prepareDownload();