-- @noindex
-- From Modules/AppManager: lua tests/registry_test.lua
-- All registrations, markers and removals below use an in-memory filesystem.
local json = dofile('lua/json.lua')
local Registry = dofile('lua/registry.lua')
local association = dofile('lua/association.lua')
local metadata = dofile('lua/metadata.lua')

local function file_text(path)
  local file = assert(io.open(path,'rb'))
  local value = file:read('*a')
  file:close()
  return value
end
local app = metadata(file_text('index.html'))
local package_version = file_text('AppManager - Package.lua'):match('@version (%S+)')
assert(app.name == 'ReaWebAPI_AppManager' and app.version == package_version)
assert(app.author and app.description)
local locales = json.decode(file_text('locales.json'))
for key,values in pairs(locales.strings) do assert(#values == #locales.languages,key) end

local page = [[<head>
  <!-- <meta name=author content=comment> -->
  <template><script>"</template>"</script><template><title>ignored</title></template></template>
  <style>/* <meta name=author content=style> */</style>
  <script>"<meta name=author content=script>"</script>
  <title>Title fallback</title>
  <META content=" Mixer &amp; &#x97F3; " name='APPLICATION-NAME'>
  <meta name=author content="A > B &copy; &notit;" content=duplicate>
  <meta name=reawebapi-version content="v2"><meta name=reawebapi-version content=1.2.3-beta.4>
  <meta name=description content="One &Tab; two">
  </head><body><meta name=author content=body>]]
local info = metadata(page)
assert(info.name == 'Mixer & 音' and info.author == 'A > B © &notit;')
assert(info.version == '1.2.3-beta.4' and info.description == 'One two')
assert(metadata('<title>A &notit; &#x80; &CounterClockwiseContourIntegral;</title>').name == 'A ¬it; € ∳')
assert(not metadata('<body><meta name=author content=no>').author)
assert(not metadata('<meta name=reawebapi-version content=1.2.3+build>').version)
assert(not metadata('<title>'..string.rep('é',513)..'</title>').name)
assert(not metadata(string.rep(' ',65536)..'<title>Late</title>').name)
assert(metadata('<title>OK</title><meta name=author content="\255">').name == 'OK')
assert(not metadata('<meta name=author content="\255">').author)

local resource, base = '/profile', '/profile/ReaWebAPI/Apps'
local fx = base .. '/.jsfx-identities'
local disk, folders, files = {}, {[base]={'.jsfx-identities'}, ['/apps']={}}, {[fx]={}}
local function put(path, value) disk[path] = type(value)=='table' and json.encode(value) or value end
local function read(path)
  assert(not path:match('/app%.json$'), 'Obsolete manifest read: '..path)
  return disk[path]
end
local function enum(entries,path,index)
  if index >= 0 and entries[path] then return entries[path][index+1] end
end
local host = {
  GetOS=function() return 'Linux' end, GetResourcePath=function() return resource end,
  EnumerateFiles=function(path,i) return enum(files,path,i) end,
  EnumerateSubdirectories=function(path,i) return enum(folders,path,i) end,
  file_exists=function(path) return disk[path] ~= nil end
}
local function registration(id,root,entry,kind,name)
  local profile = base..'/'..id
  table.insert(folders[base],id)
  folders[profile] = {'Data'}
  put(profile..'/origin.json',{schema=2, appId=id, origin='reaweb://'..id,
    root=root, entry=entry, managed=kind and true, appType=kind, displayName=name})
end
local function ordinary(id,folder,migrated)
  local root = '/apps/'..folder
  table.insert(folders['/apps'],folder)
  registration(id,root,'main.htm','ordinary','Runtime Name')
  put(root..'/.reawebapi/identity.json',{schema=migrated and 2 or 1,appId=id,migrated=migrated})
  put(root..'/main.htm',page..string.rep('x',70000))
  put(root..'/app.json',{name='Old name',version='9.9.9',entry='wrong.html'})
end
local first, copy = 'app-mixer-0000000000000001', 'app-mixer-0000000000000002'
ordinary(first,'First')
ordinary(copy,'Copy')
ordinary('old-fixed','Migrated',true)
ordinary('app-old-0000000000000003','Stale')
put('/apps/Stale/.reawebapi/identity.json',{schema=1,appId=first})
ordinary('app-old-0000000000000004','NoMarker')
disk['/apps/NoMarker/.reawebapi/identity.json']=nil
registration('gone','/apps/Missing','main.htm','jsfx','Absent FX')
registration('fallback','/apps/First','main.htm')
registration('no-entry','/apps/First')
registration('escape','/apps/First','../other.html')
registration('invalid','/apps/First','main.htm')
put(base..'/invalid/origin.json',{schema=2,root='/apps/First',appId=first,origin='reaweb://'..first})
local code = 'aabbccdd11223344'
local fxid = 'jsfx-meter-'..code
registration(fxid,'/apps/First','main.htm','jsfx','FX desc')
for i=1,18 do files[fx][i]=tostring(i)..'.lock' end
table.insert(files[fx],code..'.json')
put(fx..'/'..code..'.json',{schema=1,appId=fxid})
local migrated = 'ffeeddccbbaa3322.json'
table.insert(files[fx],migrated)
put(fx..'/'..migrated,{schema=2,appId='legacy-fx',migrated=true})
registration('legacy-fx','/apps/Copy','main.htm','jsfx','Legacy FX')

local effects = resource..'/Effects'
folders[effects]={'probe'}
files[effects..'/probe']={'a.jsfx','a.json','b.jsfx','b.json'}
for _,name in ipairs({'a','b'}) do
  local entry = name..'.HTM'
  put(effects..'/probe/'..name..'.json',{schema=1,JSFX_WebUI={entry=entry,enabled=name=='a',dawKeyboard=false}})
  registration('sidecar-'..name,effects..'/probe',entry)
end
local removed = {}
local registry = Registry.new(host,json,association.new(host,json,read),{read=read,
  remove=function(path) table.insert(removed,path); disk[path]=nil; return true end})
local function scan()
  registry.begin()
  local rows, pages = {}, 0
  repeat
    local batch, done = registry.page()
    pages=pages+1
    assert(#json.encode(batch)<1024*1024 and pages<10)
    for _,row in ipairs(batch.apps) do
      assert(not rows[row.registrationId])
      rows[row.registrationId]=row
    end
    if done then assert(pages>1 and batch.total==#folders[base]-1); return rows end
  until false
end
local rows = scan()
local a,b = rows[first],rows[copy]
assert(a.status=='available' and a.name=='Runtime Name' and a.type=='ordinary')
assert(a.version==info.version and a.author==info.author and a.description==info.description)
assert(a.entry=='main.htm' and a.identityPath=='/apps/First/.reawebapi/identity.json')
assert(a.name==b.name and a.appId~=b.appId and a.token~=b.token and a.dataPath~=b.dataPath)
assert(rows['old-fixed'].type=='ordinary' and rows['old-fixed'].status=='available')
assert(rows['app-old-0000000000000003'].status=='unverified' and rows['app-old-0000000000000003'].version==json.null)
assert(rows['app-old-0000000000000004'].status=='unverified')
assert(rows.gone.status=='missing' and rows.gone.name=='Absent FX' and rows.gone.type=='jsfx')
assert(rows.fallback.name==info.name and rows.fallback.type=='unknown')
assert(rows['no-entry'].entry==json.null and rows['no-entry'].status=='unverified')
assert(rows.escape.status=='missing' and not rows.invalid.removable)
assert(rows[fxid].name=='FX desc' and rows[fxid].type=='jsfx' and rows[fxid].version==info.version)
assert(rows[fxid].identityPath==fx..'/'..code..'.json')
assert(rows['legacy-fx'].identityPath==fx..'/'..migrated)
assert(rows['sidecar-a'].type=='jsfx' and rows['sidecar-b'].type=='unknown')
assert(registry.folder(first,a.token,'root')==a.root)
assert(not registry.remove(copy,a.token))
local fresh = scan()
assert(not registry.remove(first,a.token))
disk[b.registrationPath]=disk[b.registrationPath]..' '
assert(not registry.remove(copy,fresh[copy].token))
assert(registry.remove(first,fresh[first].token))
assert(#removed==1 and removed[1]==a.registrationPath and disk[a.identityPath] and disk[b.registrationPath])
assert(not registry.remove(first,fresh[first].token))
print('PASS: metadata, packaging, locales, identity, JSFX, pagination, copy isolation and removal')
