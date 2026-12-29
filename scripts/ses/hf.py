# Ses dosyalarını Hugging Face'teki açık veri deposuna koyar (hesap adı anahtardan bulunur).
# adres: python3 hf.py adres           → dosyalar hazırsa sitenin okuyacağı adresi yazar, değilse bir şey yazmaz
# yukle: python3 hf.py yukle klasör tam|eksik → klasör/ses altını yükler; "tam" ise hazır işareti koyar
import os, sys, urllib.request
from huggingface_hub import HfApi

api = HfApi(token=os.environ['HF_TOKEN'])
depo = f"{api.whoami()['name']}/ses-dosyalari"
adres = f'https://huggingface.co/datasets/{depo}/resolve/main'

if sys.argv[1] == 'adres':
    if api.repo_exists(depo, repo_type='dataset') and api.file_exists(depo, 'hazir', repo_type='dataset'):
        urllib.request.urlopen(f'{adres}/hazir', timeout=30)  # herkese açık mı
        print(adres)
else:
    klasor, durum = sys.argv[2], sys.argv[3]
    api.create_repo(depo, repo_type='dataset', exist_ok=True)
    api.upload_folder(repo_id=depo, repo_type='dataset', folder_path=klasor, allow_patterns='ses/**', delete_patterns='ses/**', commit_message='Ses dosyaları')
    if durum == 'tam':
        api.upload_file(path_or_fileobj=b'1', path_in_repo='hazir', repo_id=depo, repo_type='dataset')
    print('yüklendi:', depo)
