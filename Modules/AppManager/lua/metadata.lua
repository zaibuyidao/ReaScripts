-- @noindex
-- Read only static metadata from the registered entry. Never load the page or its resources.
local directory = debug.getinfo(1, 'S').source:sub(2):match('^(.*[/\\])') or ''
local entities
local c1 = {
  0x20ac,0x81,0x201a,0x192,0x201e,0x2026,0x2020,0x2021,0x2c6,0x2030,0x160,0x2039,0x152,0x8d,0x17d,0x8f,
  0x90,0x2018,0x2019,0x201c,0x201d,0x2022,0x2013,0x2014,0x2dc,0x2122,0x161,0x203a,0x153,0x9d,0x17e,0x178
}
local function reference(key, next_char, attribute)
  if key:sub(1,1) == '#' then
    local hex = key:sub(2,2):lower() == 'x'
    local digits, rest = key:match(hex and '^#[xX](%x+);?(.*)$' or '^#(%d+);?(.*)$')
    if not digits then return end
    digits = digits:gsub('^0+', '')
    local n = #digits <= 7 and tonumber(digits, hex and 16 or 10) or 0
    if n == 0 or n > 0x10ffff or n >= 0xd800 and n <= 0xdfff then n = 0xfffd end
    return utf8.char(c1[n - 127] or n) .. rest
  end
  entities = entities or dofile(directory .. 'html_entities.lua')
  -- Without a semicolon, a match before '=' or an alphanumeric is literal in an attribute.
  for length = math.min(#key,32), 1, -1 do
    local name = key:sub(1,length)
    if entities[name] then
      local following = length == #key and next_char or key:sub(length+1,length+1)
      if attribute and name:sub(-1) ~= ';' and following:match('[A-Za-z0-9=]') then return end
      return entities[name] .. key:sub(length+1)
    end
  end
end

local function text(s, attribute)
  local decoded = s:gsub('&(#?[A-Za-z0-9]+;?)()', function(key, pos)
    return reference(key, s:sub(pos,pos), attribute) or false
  end)
  decoded = decoded:gsub('[ \t\r\n\f]+',' '):gsub('^ ',''):gsub(' $','')
  if #decoded > 0 and #decoded <= 1024 and not decoded:find('%z') and utf8.len(decoded) then return decoded end
end

local fields = {['application-name']='name', ['reawebapi-version']='version', author='author', description='description'}
local function meta(attrs, result)
  local found, pos = {}, 1
  while pos <= #attrs do
    local key, after = attrs:match('^[ \t\r\n\f/]*([^ \t\r\n\f/=]+)[ \t\r\n\f]*()', pos)
    if not key then break end
    pos = after
    if attrs:sub(pos,pos) == '=' then
      pos = attrs:match('^=[ \t\r\n\f]*()', pos)
      local quote = attrs:sub(pos,pos)
      local quoted = quote == '"' or quote == "'"
      if quoted then pos = pos + 1 end
      local last = attrs:find(quoted and quote or '[ \t\r\n\f]', pos) or #attrs+1
      key = key:lower()
      if (key == 'name' or key == 'content') and not found[key] then
        found[key] = attrs:sub(pos,last-1)
      end
      pos = last + (quoted and 1 or 0)
    end
  end
  if not found.name or not found.content then return end
  local field = fields[(text(found.name,true) or ''):lower()]
  if not field or result[field] then return end
  local value = text(found.content,true)
  if field == 'version' and value then
    if #value > 128 or not (value:match('^%d+%.%d+%.%d+$') or value:match('^%d+%.%d+%.%d+%-[A-Za-z0-9.-]+$')) then return end
  end
  result[field] = value
end

local raw = {title=true, script=true, style=true, noscript=true, textarea=true, iframe=true,
             xmp=true, noembed=true, noframes=true}
local function tag_end(html, pos)
  while true do
    local at = html:find([=[["'>]]=], pos)
    if not at then return end
    local ch = html:sub(at,at)
    if ch == '>' then return at end
    local close = html:find(ch,at+1,true)
    if not close then return end
    pos = close+1
  end
end

return function(html)
  local info, title, pos, depth = {}, nil, 1, 0
  html = html:sub(1,65536)
  local lower = html:lower()
  while true do
    local start = lower:find('<',pos,true)
    if not start then break end
    if lower:sub(start,start+3) == '<!--' then
      local close = lower:find('-->',start+4,true)
      if not close then break end
      pos = close+3
    else
      local slash, tag, at = lower:match('^<(/?)([a-z!?][^ \t\r\n\f/>]*)()',start)
      if not tag then
        pos = start+1
      else
        local last = tag_end(html,at)
        if not last then break end
        pos = last+1
        if tag == 'template' then
          depth = math.max(0,depth + (slash == '' and 1 or -1))
        elseif depth == 0 and (slash..tag == '/head' or slash..tag == 'body') then
          break
        elseif slash == '' and depth == 0 and tag == 'meta' then
          meta(html:sub(at,last-1),info)
        elseif slash == '' and raw[tag] then
          local close = lower:find('</'..tag..'[ \t\r\n\f/>]',pos)
          local finish = close and tag_end(html,close+2+#tag)
          if not finish then break end
          if depth == 0 and tag == 'title' and not title then title = text(html:sub(pos,close-1)) end
          pos = finish+1
        end
      end
    end
  end
  info.name = info.name or title
  return info
end
