-- @noindex
local directory = debug.getinfo(1, 'S').source:sub(2):match('^(.*[/\\])') or ''
local metadata = dofile(directory .. 'metadata.lua')
local M = {}
local sequence = 0
local function read_file(path, header)
  local file = io.open(path, 'rb')
  if not file then return nil end
  local text, reason = file:read(header and 65536 or 65537); file:close()
  if header then
    if reason then return nil end
    return text or ''
  end
  if not text or #text > 65536 then return nil, 'Metadata exceeds 64 KiB' end
  return text
end
function M.new(r, json, classify, files)
  files = files or {read=read_file, remove=os.remove}
  local windows = r.GetOS():match('^Win') ~= nil
  local base = r.GetResourcePath():gsub('\\', '/') .. '/ReaWebAPI/Apps'
  local fx_directory = base .. '/.jsfx-identities'
  local fx_markers, fx_offset
  local saved, generation, offset, count, directories = {}, 0, 0, 0, {}
  local self = {}
  local function comparable(path) return windows and path:lower() or path end
  local function absolute(path)
    if type(path) ~= 'string' or path:find('%c') then return nil end
    if windows then path = path:gsub('\\', '/') end
    if not (windows and (path:match('^%a:/') or path:match('^//[^/]+/[^/]+'))
      or not windows and path:sub(1,1) == '/') then return nil end
    if path:match('^%a:/$') or path == '/' then return path end
    return path:gsub('/+$','')
  end
  local function entry_path(entry)
    if type(entry) ~= 'string' or entry:find('[%c:\\]') or entry:sub(1,1) == '/' then return nil end
    local parts = {}
    for part in entry:gmatch('[^/]+') do
      if part == '..' then return nil end
      if part ~= '.' then parts[#parts+1] = part end
    end
    entry = table.concat(parts, '/')
    if not (entry:lower():match('%.html$') or entry:lower():match('%.htm$')) then return nil end
    return entry
  end
  function self.directory_exists(path)
    path = absolute(path)
    if not path then return false end
    if path == '/' or path:match('^%a:/$') then
      return r.EnumerateSubdirectories(path,0) ~= nil or r.EnumerateFiles(path,0) ~= nil
    end
    local parent, name = path:match('^(.*)/([^/]+)$')
    if not parent then return false end
    if parent == '' then parent = '/' elseif parent:match('^%a:$') then parent = parent .. '/' end
    local key = comparable(parent)
    if not directories[key] then
      local entries = {}
      r.EnumerateSubdirectories(parent,-1)
      for index=0,8191 do
        local child = r.EnumerateSubdirectories(parent,index)
        if not child then break end
        entries[comparable(child)] = true
      end
      directories[key] = entries
    end
    return directories[key][comparable(name)] == true
  end
  local function decode(path)
    local raw, reason = files.read(path)
    if not raw then return nil, reason, nil end
    if not utf8.len(raw) then return nil, 'Invalid JSON metadata', raw end
    local ok, data = pcall(json.decode,raw)
    if not ok or type(data) ~= 'table' or data == json.null then return nil, 'Invalid JSON metadata', raw end
    return data, nil, raw
  end
  local function valid_record(data, id)
    return data and (data.schema == 1 or data.schema == 2) and absolute(data.root)
      and (data.schema == 1 or data.appId == id and data.origin == 'reaweb://' .. id)
  end
  -- A migrated marker is backed by its existing profile. Never assign or rewrite an App ID.
  local function marker_id(marker, code)
    if not marker or type(marker.appId) ~= 'string' or not marker.appId:match('^[a-z0-9%-]+$') then return end
    local id = marker.appId
    local keys = 0
    for _ in pairs(marker) do keys = keys + 1 end
    if marker.schema == 2 and keys == 3 and marker.migrated == true then return id end
    if marker.schema ~= 1 or keys ~= 2 then return end
    if not code and #id == 36 and id:match('^app%-%x+$') then return id end
    local prefix, slug, suffix = id:match('^(%a+)%-(.+)%-(%x+)$')
    if not suffix or #suffix ~= 16 or #slug > 40 then return end
    if code and prefix == 'jsfx' and suffix == code or not code and prefix == 'app' then return id end
  end
  -- FX markers live outside the HTML root. Index them once per refresh, in bounded batches.
  local function index_fx_marker()
    local file = r.EnumerateFiles(fx_directory,fx_offset)
    if not file then fx_offset = nil; return end
    fx_offset = fx_offset + 1
    local code = file:match('^([0-9a-f]+)%.json$')
    if not code or #code ~= 16 then return end
    local path = fx_directory .. '/' .. file
    local id = marker_id(decode(path),code)
    if id then
      if fx_markers[id] == nil then fx_markers[id] = path else fx_markers[id] = false end
    end
  end
  local function identify(row, data, id)
    if data.appType == 'ordinary' or data.appType == 'jsfx' then
      row.type, row.typeSource = data.appType, 'ReaWebAPI registration'
    end
    if row.type ~= 'ordinary' and fx_markers[id] then
      row.identityPath = fx_markers[id]
      if row.type == 'unknown' then row.type, row.typeSource = 'jsfx', 'Matching JSFX identity marker' end
    elseif row.type ~= 'jsfx' and row.rootExists then
      local path = row.root .. '/.reawebapi/identity.json'
      local marker = decode(path)
      local owner = marker_id(marker)
      if owner == id then
        row.identityPath = path
        if row.type == 'unknown' then
          row.type, row.typeSource = 'ordinary', 'Matching persistent ordinary WebUI identity marker'
        end
      elseif data.managed == true and row.type == 'ordinary' then
        return owner and 'App identity changed' or 'App identity unavailable'
      end
    end
    if row.type == 'unknown' then classify(row) end
  end
  local function inspect(id)
    if not id:match('^[a-z0-9%-]+$') then return nil end
    local profile = base .. '/' .. id
    local path = profile .. '/origin.json'
    local data, reason, raw = decode(path)
    if not raw and not reason and not r.file_exists(path) then return nil end
    local row = {registrationId=id, name=id, appId=json.null, origin=json.null,
      root=json.null, entry=json.null, version=json.null, author=json.null,
      type='unknown', typeSource=json.null, status='unverified',
      validation=reason or 'Binding has not been verified', removable=false,
      rootExists=false, dataExists=false, identityPath=json.null,
      registrationPath=path, dataPath=profile .. '/Data', windowStatePath=profile .. '/WindowState'}
    if not valid_record(data,id) then return row end
    row.appId, row.origin, row.root = id, 'reaweb://' .. id, absolute(data.root)
    row.name = row.root:match('([^/]+)$') or id
    row.removable, row.token = true, tostring(generation) .. ':' .. id
    saved[id] = {raw=raw, row=row}
    row.rootExists = self.directory_exists(row.root)
    row.dataExists = self.directory_exists(row.dataPath)
    -- origin.json is the last registered snapshot. A side page, folder rename or
    -- another installation with the same name must not replace its main entry.
    local entry = data.entry
    row.entry = entry_path(entry) or json.null
    local name = data.displayName
    local registered_name = type(name) == 'string' and #name > 0 and #name <= 1024 and not name:find('%z')
    if registered_name then row.name = name end
    local identity_issue = identify(row,data,id)
    if not row.rootExists then
      row.status, row.validation = 'missing', 'Root does not exist or is not a directory'
    elseif entry ~= nil and row.entry == json.null then
      row.status, row.validation = 'missing', 'Recorded Entry is not a valid relative HTML path'
    elseif row.entry == json.null then row.validation = 'Entry metadata is unavailable'
    else
      local path = row.root .. '/' .. row.entry
      if not r.file_exists(path) then
        row.status, row.validation = 'missing', 'Entry is missing or is not a regular HTML file'
      elseif identity_issue == 'App identity changed' then
        row.validation = identity_issue
      else
        local header = files.read(path,true)
        if header then
          local info = metadata(header)
          if not registered_name and row.type ~= 'jsfx' then row.name = info.name or row.name end
          row.version, row.author = info.version or json.null, info.author or json.null
          row.description = info.description
          row.status = identity_issue and 'unverified' or 'available'
          row.validation = identity_issue or 'Root is accessible and Entry is a readable HTML file'
        else
          row.status, row.validation = 'missing', 'Entry is missing or is not a regular HTML file'
        end
      end
    end
    return row
  end
  function self.begin()
    sequence = sequence + 1
    generation = sequence
    saved, directories, offset, count = {}, {}, 0, 0
    fx_markers, fx_offset = {}, 0
    r.EnumerateFiles(fx_directory,-1)
    r.EnumerateSubdirectories(base,-1)
  end
  function self.page()
    local rows, complete, truncated = json.array(), false, false
    local budget = 16
    while fx_offset and fx_offset < 8192 and budget > 0 do
      index_fx_marker()
      if fx_offset then budget = budget - 1 end
    end
    for _=1,budget do
      if offset >= 8192 then
        complete, truncated = true, r.EnumerateSubdirectories(base,offset) ~= nil
        break
      end
      local id = r.EnumerateSubdirectories(base,offset)
      if not id then complete = true; break end
      offset = offset + 1
      local row = inspect(id)
      if row then rows[#rows+1] = row; count = count + 1 end
    end
    if fx_offset == 8192 then truncated = true end
    return {apps=rows, total=count, nextOffset=complete and json.null or offset, truncated=truncated}, complete
  end
  function self.validate(id, token)
    local item = type(id) == 'string' and saved[id]
    if not item or token ~= item.row.token then return nil, 'stale' end
    if files.read(item.row.registrationPath) ~= item.raw then return nil, 'stale' end
    return item.row
  end
  function self.remove(id, token)
    local row, error_key = self.validate(id,token)
    if not row then return false, error_key end
    -- Best-effort snapshot check. Lua does not participate in Runtime binding locks.
    if not files.remove(row.registrationPath) then return false, 'removeFailed' end
    saved[id] = nil
    return true
  end
  function self.folder(id, token, kind)
    local row, error_key = self.validate(id,token)
    if not row then return nil, error_key end
    if kind ~= 'root' and kind ~= 'data' then return nil, 'invalidRequest' end
    local path = kind == 'root' and row.root or row.dataPath
    directories = {}
    if not self.directory_exists(path) then return nil, 'folderUnavailable' end
    return path
  end
  return self
end
return M
