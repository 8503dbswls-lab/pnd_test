#!/usr/bin/env python3
"""Refresh static search/share metadata and the sitemap using the configured site URL.

Run from any directory with Python 3. To change the public domain, pass
--base-url with the complete HTTPS site root, then review and publish the changes.
This script changes no hosting settings, domain records or visible page content.
"""
from pathlib import Path
import argparse
import html
import json
import re
import xml.etree.ElementTree as ET
from urllib.parse import urlparse

ROOT=Path(__file__).resolve().parents[1]
SETTINGS=ROOT/'docs/site-settings.json'
parser=argparse.ArgumentParser()
parser.add_argument('--base-url')
args=parser.parse_args()
settings=json.loads(SETTINGS.read_text())
base=args.base_url or settings['base_url']
if not base.endswith('/'):base+='/'
parts=urlparse(base)
if parts.scheme!='https' or not parts.netloc or parts.query or parts.fragment:
    raise SystemExit('Use a complete HTTPS site root without a query or fragment.')
if args.base_url:
    settings['base_url']=base
    SETTINGS.write_text(json.dumps(settings,ensure_ascii=False,indent=2)+'\n')

def attrs(tag):
    return {m[0].lower():html.unescape(m[2]) for m in re.findall(r'([\w:-]+)\s*=\s*([\"\x27])(.*?)\2',tag,re.S)}

def tag(name, value, kind='name'):
    return '<meta '+kind+'="'+html.escape(name,quote=True)+'" content="'+html.escape(value,quote=True)+'">'

def clear_meta(match):
    a=attrs(match.group())
    if a.get('name','').lower() in ('description','robots','twitter:card') or a.get('property','').lower().startswith('og:'):
        return ''
    return match.group()

def clear_link(match):
    a=attrs(match.group())
    if a.get('rel','').lower()=='canonical' or ('hreflang' in a and a.get('rel','').lower()=='alternate'):
        return ''
    return match.group()

changed=[]
for p in sorted(ROOT.glob('*.html'))+sorted((ROOT/'en').glob('*.html')):
    original=p.read_text();match=re.search(r'(<head\b[^>]*>)(.*?)(</head>)',original,re.I|re.S)
    if not match:raise SystemExit('Missing head: '+str(p))
    en=p.parent.name=='en';lang='en' if en else 'ko';prefix='en/' if en else ''
    head=re.sub(r'<meta\b[^>]*>',clear_meta,match.group(2),flags=re.I)
    head=re.sub(r'<link\b[^>]*>',clear_link,head,flags=re.I)
    head=re.sub(r'\n*<!-- PND managed metadata -->.*?<!-- /PND managed metadata -->\n*','',head,flags=re.S)
    title_match=re.search(r'<title>(.*?)</title>',head,re.I|re.S)
    title=html.unescape(title_match.group(1)) if title_match else 'P&D INDUSTRY'
    if p.name=='contact.html':
        title='Quotes & Technical Enquiries | P&D INDUSTRY' if en else '견적·기술 문의 | ㈜피엔디산업'
        head=re.sub(r'<title>.*?</title>','<title>'+html.escape(title)+'</title>',head,flags=re.I|re.S)
    metadata=[]
    if p.name in ('404.html','vision.html','company-profile.html'):
        metadata.append(tag('robots','noindex, follow'))
        if p.name!='404.html':
            metadata.append('<link rel="canonical" href="'+base+prefix+'company.html">')
    else:
        info=settings['pages'][p.name];url=base+prefix+p.name
        metadata.extend([tag('description',info[lang]),'<link rel="canonical" href="'+url+'">'])
        for code,rel in [('ko',p.name),('en','en/'+p.name),('x-default',p.name)]:
            metadata.append('<link rel="alternate" hreflang="'+code+'" href="'+base+rel+'">')
        for key,value in [('type','website'),('site_name','P&D INDUSTRY'),('title',title),('description',info[lang]),('url',url),('locale','en_US' if en else 'ko_KR'),('locale:alternate','ko_KR' if en else 'en_US'),('image',base+'assets/images/'+info['image']),('image:alt',title.split(' | ')[0])]:
            metadata.append(tag('og:'+key,value,'property'))
        metadata.append(tag('twitter:card','summary' if info['image']=='pnd-icon.png' else 'summary_large_image'))
    head=head.rstrip()
    block='\n<!-- PND managed metadata -->\n'+'\n'.join(metadata)+'\n<!-- /PND managed metadata -->\n'
    result=original[:match.start()]+match.group(1)+head+block+match.group(3)+original[match.end():]
    p.write_text(result);changed.append(str(p.relative_to(ROOT)))

NS='http://www.sitemaps.org/schemas/sitemap/0.9'
XHTML='http://www.w3.org/1999/xhtml'
ET.register_namespace('',NS);ET.register_namespace('xhtml',XHTML)
urlset=ET.Element('{'+NS+'}urlset')
for name in settings['pages']:
    for prefix in ('','en/'):
        node=ET.SubElement(urlset,'{'+NS+'}url')
        ET.SubElement(node,'{'+NS+'}loc').text=base+prefix+name
        ET.SubElement(node,'{'+NS+'}lastmod').text=settings['updated']
        for language,path in [('ko',name),('en','en/'+name),('x-default',name)]:
            ET.SubElement(node,'{'+XHTML+'}link',{'rel':'alternate','hreflang':language,'href':base+path})
ET.indent(urlset,space='  ')
ET.ElementTree(urlset).write(ROOT/'sitemap.xml',encoding='utf-8',xml_declaration=True)
print(json.dumps({'pages':len(changed),'sitemap_urls':2*len(settings['pages']),'base_url':base}))
