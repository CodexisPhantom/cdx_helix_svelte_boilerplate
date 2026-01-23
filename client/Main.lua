local UI = WebUI("Test", "cdx_helix_svelte_boilerplate/build/index.html")
if not UI then return end

local function openUI()
    if HPlayer:GetInputMode() == 1 then return end
    UI:BringToFront()
    UI:SetInputMode(1)
    UI:SendEvent("nui:open", {
        view = "default"
    })
end

local function closeUI()
    UI:SetInputMode(0)
    UI:SendEvent("nui:close", {
        view = "default"
    })
end

UI:RegisterEventHandler("nui:requestClose", function(eventData, callback)
    if eventData and eventData.view then
        closeUI()
    end
    callback({
        success = true
    })
end)

openUI()
function onShutdown()
    if UI then
        closeUI()
        UI:Destroy()
    end
end
