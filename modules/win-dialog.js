/*
Copyright 2021-2022 Intel Corporation
@author Bryan Roe

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
*/

const ptrsize = require('_GenericMarshal').PointerSize;const HALFTONE = 4;
const SmoothingModeAntiAlias = 5;
const InterpolationModeBicubic = 8;

const WM_SETFONT = 0x0030;
const WM_CTLCOLORSTATIC = 0x0138;
const WM_CTLCOLOREDIT = 0x0135;
const WM_CLOSE = 0x0010;
const WM_SETFOCUS = 0x0007;
const COLOR_WINDOWTEXT = 8;
const COLOR_BTNFACE = 15;

const WM_CREATE = 0x0001;
const WS_TABSTOP = 0x00010000;
const WS_VISIBLE = 0x10000000;
const WS_CHILD = 0x40000000;
const WM_LBUTTONDOWN = 0x0201;

const SWP_NOZORDER = 0x0004;
const SWP_SHOWWINDOW = 0x0040;
const SWP_NOCOPYBITS = 0x0100;



const BS_DEFPUSHBUTTON = 0x00000001;
const BS_CHECKBOX = 0x00000002;
const WM_ERASEBKGND = 0x0014;
const WM_USER = 0x0400;
const EM_SETBKGNDCOLOR = (WM_USER + 67);
const EM_SETCHARFORMAT = (WM_USER + 68);
const SCF_SELECTION = 0x0001;
const SCF_ALL = 0x0004;
const CFM_STRIKEOUT = 0x00000008;
const CFE_STRIKEOUT = 0x00000008;

const MONITOR_DEFAULTTOPRIMARY = 0x00000001;
const WM_NCLBUTTONDOWN = 0x00A1;
const HT_CAPTION = 2;
const WM_WINDOWPOSCHANGING = 70;
const WM_WINDOWPOSCHANGED = 0x0047;
const WM_SIZE = 0x0005;
const IDC_ARROW = 32512;
const IDC_HAND = 32649;
const GCLP_HCURSOR = -12;

const WM_NCCALCSIZE = 0x0083;
const WM_MOUSEMOVE = 0x0200;
const WVR_REDRAW = 0x0300;

const WM_COMMAND = 0x0111;
const WS_VSCROLL = 0x00200000;
const WS_HSCROLL = 0x00100000;
const CFM_COLOR = 0x40000000;

const SPI_GETWORKAREA = 0x0030;

const BS_MULTILINE = 0x00002000;
const BST_UNCHECKED = 0x0000;
const BST_CHECKED = 0x0001;
const SS_BLACKRECT = 0x00000004;
const SS_GRAYRECT = 0x00000005;

const SS_LEFT = 0x00000000;
const SS_CENTER = 0x00000001;
const SS_RIGHT = 0x00000002;
const SS_REALSIZECONTROL = 0x00000040;
const WM_NCHITTEST = 0x0084;
const HTCAPTION = 2;
const DS_CENTER = 0x0800;
const SS_CENTERIMAGE = 0x00000200;


const FW_DONTCARE = 0;
const FW_THIN = 100;
const FW_EXTRALIGHT = 200;
const FW_LIGHT = 300;
const FW_NORMAL = 400;
const FW_MEDIUM = 500;
const FW_SEMIBOLD = 600;
const FW_BOLD = 700;
const FW_EXTRABOLD = 800;
const FW_HEAVY = 900;

const DEFAULT_CHARSET = 1;

const OUT_DEFAULT_PRECIS = 0;
const OUT_STRING_PRECIS = 1;
const OUT_CHARACTER_PRECIS = 2;
const OUT_STROKE_PRECIS = 3;
const OUT_TT_PRECIS = 4;
const OUT_DEVICE_PRECIS = 5;
const OUT_RASTER_PRECIS = 6;
const OUT_TT_ONLY_PRECIS = 7;
const OUT_OUTLINE_PRECIS = 8;
const OUT_SCREEN_OUTLINE_PRECIS = 9;
const OUT_PS_ONLY_PRECIS = 10;

const CLIP_DEFAULT_PRECIS = 0;
const CLIP_CHARACTER_PRECIS = 1;
const CLIP_STROKE_PRECIS = 2;
const CLIP_MASK = 0xf;
const CLIP_LH_ANGLES = (1 << 4);
const CLIP_TT_ALWAYS = (2 << 4);

const DEFAULT_QUALITY = 0;
const DRAFT_QUALITY = 1;
const PROOF_QUALITY = 2;

const DEFAULT_PITCH = 0;
const FIXED_PITCH = 1;
const VARIABLE_PITCH = 2;

const FF_DONTCARE = (0 << 4);  /* Don't care or don't know. */
const FF_ROMAN = (1 << 4);  /* Variable stroke width, serifed. */
const FF_SWISS = (2 << 4);  /* Variable stroke width, sans-serifed. */
const FF_MODERN = (3 << 4);  /* Constant stroke width, serifed or sans-serifed. */
const FF_SCRIPT = (4 << 4);  /* Cursive, etc. */
const FF_DECORATIVE = (5 << 4);  /* Old English, etc. */

const ES_LEFT = 0x0000;
const ES_CENTER = 0x0001;
const ES_RIGHT = 0x0002;
const ES_MULTILINE = 0x0004;
const ES_UPPERCASE = 0x0008;
const ES_LOWERCASE = 0x0010;
const ES_PASSWORD = 0x0020;
const ES_AUTOVSCROLL = 0x0040;
const ES_AUTOHSCROLL = 0x0080;
const ES_NOHIDESEL = 0x0100;
const ES_OEMCONVERT = 0x0400;
const ES_READONLY = 0x0800;
const ES_WANTRETURN = 0x1000;

const STM_SETIMAGE = 0x0172;
const STM_GETIMAGE = 0x0173;
const IMAGE_BITMAP = 0;

// MeshCentral mesh mark (favicon geometry), rendered in the site brand blue (--intel-blue #0068B5), palette PNG, 192x192.
var closeIconImage = "iVBORw0KGgoAAAANSUhEUgAAABwAAAAcCAYAAAByDd+UAAACrUlEQVR42u1VT0hTcRz//t6Gy1m6t7lcJgV5S6XoFJ0ytAWaDQ+PCCKWFC26BJ26vPfOXQrG4G3UyqHEW6Jsg9QgUzrVQcTmYYc6pCa4ufcmbG7vz7eDDGI4e5p1iH2uX/h8vt/v5/f9/ABqqOG/gCiKJpZlqWp1RCSiKJoOROxXIUQkO4ntVt+XWODlxEDg+ZtT5Wkr66GQaA+OJpg/Ei0TC5H4gJj4iKHReFIQxo5VrvjJ8HBDcCT2fnz6EwqR2P3KpipR1ZdkMomISEDFlJyTv9hs9tPUkbopf1h0MQyjcRyHghCz2ig6RtOO7kx6fQV1mEdEkkwmsRpv1U5mZ2cRAKhHD++tu/s946qquW20o0tTVHff4PVoPPOj1FRU3trs9ks5WVpWCorb5702DwAUz/N6NV5iZLUMw2j+cMJlqYN3DufRzvTa6medENnpbOmRspnVkqr0+m56llh2xszz3epufMSonwzDaE9Doy2HGxon6iyW84AASklJacrW1bu3BlMsy5p5nld/x0UZESz72dpkzuo6bgICICIgaPnNkpoGAOjo6EAjXJSR0+B5Xg8G4/WyUj/paHb2Fgr5r1uFwqLN3ny2yWqd84cTLoZhNCPHv+tKEZEQQlCIxaxUjsS3H4i8oivKRcVkylgImWuk6U4pm1k0F8llr7d/rdzgngURkXAcR9rbLzRvmYojNO3oycnScimvuH1DniUAAH9YdFks9dM22tElbaQXKKAGb9/o+wYAQAjBPa2U4z6YeJ7XC6R4p/X4iR5Zkr4XivkrviHPEsuyZlEUTQ+8zJq+WXJL2Y2F1raTZ1Rdf0wIwWg0Su0nbAgiknA4fOjF68lnQiR2btvTGXNlGgUjY22volOBwEiCPpBM3SnIDyywd5rU6Pf0N8RrqOHf4yef0mZ+T8oG2AAAAABJRU5ErkJggg==";
var hairLineImage = "iVBORw0KGgoAAAANSUhEUgAAACAAAAACCAYAAAA5Ht7JAAAAGElEQVR4nGN08gj6zzCAgGkgLWdgYGAAANwHAd+m2/TeAAAAAElFTkSuQmCC";
var okButtonImage = "iVBORw0KGgoAAAANSUhEUgAAAYgAAAAkCAYAAACT6q0HAAANfklEQVR42u2de3BU133Hv79z7t2HpBUIIQuEAcc8DNQe4jgBOyGOE6eeFGxIJkWuH43rmBoXJ5lkmk6m05laTtNpp5mkTezUgTrgZGrT4HQaQ/EET6bUj4mDwY84gG0kwIZYQuit3dU+7j3n1z/uvbsSrIRwIywxv8/Manek3asd6ezvc37ndx6ECGYCtZCiB+31W0+vGfTpU12dHX/BoCTYAkQQBEEQLgbYkpNQMc3Pz0zF9y6bEX94W3NTF3awRjOZ6FlB1H+AFR5sAXOLWvLPrU92p4vrhnxQLt0PMEfPEgRBEC4KCLAWbrIKsXgCddWx03Oq+e59X7ri6Ws2H3Bf3vhhL3gWM6GlhbilhRZ+p/WpkwNmTXGgy5Ii1kppkYMwNZo7gShIdM9ssswAA7AMBI/O/9oV+2DjuBaN8QHi9/BeBOH3k0AAIAJbay2zYeW69dNr7OLG5NoXNy7YHUmCsIM1rwcWffvNnSfSvNpL93haK5el7QpTAEWBGDxjwT4DhgMTRA2YCFAEOATSCq4mMHMoi3F8jhiwo3wYtKJzvDfAMzzGB/Tc1xCEC9LBYrY+FOrrpvHiemfdi/dfsXv9DtakCFjwjwd//k7WWecNdnlaaVd6NsKkb9AUyKFYMIBhVNW4WHJJEksbk5iVclEV1wADmaJBx4CHQ6eGcKQ7h0LGB1xCLKZh7blbuqsJSVdF8bx8z0CmYEZ9vSKCVzSorXagFQW+CrMby4CrCD4z0jkjQ7jC5JEEKzTMrONls2tvePaeOS84q7acXH2wI72uONDtO1rkIEyNrME3Fr5ncPVltbh75SVYvawO8+vicEbpkXuG0dadx85Dvdi2rxNv/S4LHddQChWzCUcRClkPf/rxJnzvcx+AZYYiKhkiWzS46p9eQ0/Wg6MJw5MMrQjFjIfmaxvx0OcvR1wTKMx0jGW4mtCV8dD82Fs48E4ajqvGndEIwkTBRErD+r1Zz3m3u//vDjDf5AwM5W8Z8iwHbV9aqTDJ5aAAr2iRSmh887MfwKZVsxHTZSnYcEho5AgTwdWEpY1JLG2cg00fm4Xv7m3Ht545Cc8wXK1GHUaKOYTahD77+7pydUErQjHr4dZrG/GTOxePeG8R/Tkff/ZEK/YfG4SbcEb93YJw4TNzpf3cIGeTqZXbf4U6pzedu6uQGSStyZF2Kkz2zMErGlw6PY7/vGcJVsxLAQB8G/buEcjhzCzCtwwChYVqRiqu8cBn5mLF/Brc8eO3MJA30A5V7MVzWM4wzNAUZApEgFfhyZEcbgvl4FBwTSLAWoZWQeaw7tE38OKRAcSqHRhJHYTJlEWAiUD+oHFi//vKsU2KiZIsZhAmvRwAayxmVLnYee8yrJiXghfWECIhKAoe27A+kCmY0nBRNLvJCesBnmH80dI6/McXlyCuacylPqXZUcNvZzzHCeVw+3Wz8JM7F0MTwUbvmwN5dGVDObQOIC5yECazJkCagaQDkYMwNZJfGN/g++svx9VzqsOhISr18hUB6YLB959tx86DfTjel4ciYNHMJD6/vB73r5odzmAKAryrCZ5h3LR4Olpuno9v/OwY3CoH76Wz5BAhn/Vw50dn4bE7FkMhKFUoCiZVaQJOZzys/bfD2Nc2iHiVA1/kIEz6TxysI38GYbKjFaGY83HTVfW440MNpUJvIIdg+OjdgSI++6M3cODIABBTQVQG0NlXxAuHe7H7cC923LUE05Ia4CCjiLKNr13fhO0vd+G1Exm48WB207gzG0XID3n4wsdmY+vtiyrKoTPj4ZYth7H/qMhBmGKZu/wJhMmOZYA04avXzz5rGgWHt41PHsWBI/1ITnPhxhQcTXA0wY1rJGvj+OVrPfj6zuNQRKVrEAU1CVcTvrRqNmD5vGacOopgsx7uXtWEbaPI4VTaw82bRQ6CCEIQfv8NlADft1jQWIVPLpoGCnvtQDBlVBHhF2/2YfdvuhFLxeD5XFonFy1y84yFk3Lx431d2H8iEwTwMFBHxe21V87AjOlxFH07LkkQEbrDabBbb1tYWiMRyIGhCegYLGLNlsM4cEzkIIggBGECBEFA0eATl9ci4SjY4b388MH2V7pBtryQDRWyDE0Ek/fx09e6zxIQADTUuFgxrwbwGDSO1c05z+Crn2jCttsXln5nWQ6E9lAOr4gcBBGEIEwsVzZVASgvaouCftEw9p1Igx0FM0aB2TIDjsK+d9LgcFZR9OwoeC+fXQ34BprGyhyC+xlVLr699jLo8BvRcJWmoB6yevNhvHo8jXi1yEEQQQjChGCYAVdh3vT4iAAdueB02kP7QDEY8B8jDjMAOITW7jyynhn2zTJz6+KAonFN7FNUrn9EW2+okhwO4Tdvh3IwIgdBBCEIEwIzQFqhrqryhLueIQ+e4XM35DBOZwsGmbwZmRWE99OTGnDGv+0FYdj+TBTI6sZ/PYjXT2REDoIIQhAmEhrWW49pNSKDiCJ+3ucgyxhHZZkoEE7Os5USCMSdaAXc+Qd2ZqAmofHRy1IAA2zl/yeIIARh4rKH8N4yUDS2FIiH6yPhULBl9jhierRILumqEQKKKPrhwRHjnOwaZRoUfqlyFbbetgj33dCE4pAvW3kLIghBmNAsggA2Fn1DfsWfz6hyg/UI40xHqmMaNWdsvhe5pS9nAN9ivHE92kYjunx0KNEj6xfgvk82oZgVSQgiCEGYMHSwMx5O9BdGZBDRUFNjykVTbSxYmUbn8IPPWNiQQLWrUSmFONlfCBbL0bmzmr6cj/96vae0KC66HIkkBBGEIFxYDnYMlXrtUTA2zIhpwsr5NSDflqacVu7tE+BbXDs/VTqXIXp2tNnf6+1ZwNEYs7bMZXHdtb0VW359CprKU2WJRBKCCEIQLgiWGYhpPHt0EAXfQg1bvxA9uO1DDWBdnnJaKXswzNAJB7d+cOYZ1w/uuzIeXjqRAVwCj2Mak1ZATCls/PdWbHvpNBxFIglBBCEIF1YQgOMoHO0cwt62gWCcPwzEWhEsMz6zpA6rr5qJYroI1yGoYdtyB4cFKfhpD19Y2YCPzKspbb9dEhCAXYd60dNfQMxR45rDFCy2C6bgbnj8CLa+1CmSEEQQgvB+NFI2jH95ruOsDIHCn29pXoBrFk1HbsCDV7TwDcM3DK9gkBss4Mbl9fjO2uDoUBoW5BWCbb8ffqEjWCR3nvKCBpRW2PB4G360TyQhXFzIdt/CpMcww0042PPbHjzxahduv7qhdB4Ehae8zZkWw//cfyUeeq4dTx3sxdt9BSgCFtYn8MfLZ2LTx4OjSaOprkBQN3A14bt72/HqsTTcKue8tvouScYBGIQNT7QBAO5Z2QjfcumgInBZEgDww73tcpqcMFUEwVYyCWHyw9COwpefPIY/aKzC8qZqeMOCsGWgNqHxNzfNxV//4aXIFoNdWWviekQwjxbLRXL4ZesA/va/34ET13ivJytaDs7KRigJZmDDtSIJYcp/5qyCk1Cy7FOY7FgOhnJ6s+HhOyczcBWBUJ5BZLl8PnUqrkty8C0H23+Hj6MT5fa81Ydbt76BvGGQwqh7MDFXuI0iCa0Jf/5EGx79dXm4iYdVz41lPLJ+ATbe0IRixoOMNgmTsztGgOUalSD/V26iGmzFEsJklwTDjSmc7Cvi0w8fxEPPtcMzQS9dEcJbEJQ9E9wiYRCVz6xOFwy+ueckbtnyBnpzBo47+v5LUbE7ygSUCo8srRDZS5JwR0oiqkUoKhfHf9i8APd/+lJ4eSOSECYNQbJLKqn8QlXCfcapTyV3duTouqFCzigiGWoSJrckLOC6CumiwVd2HMVj+7tw94pLsHpZHebVxUNZnB1xPcNo685j16FebNvXiTd/l4WOa7gOjVl3KPqMwbyB5UA00VzabNFULGjb8HxsuIR7t7fBMvAnV88MjoFHeTgMzPiHm+ejP+fj8ZdOw42Nf5NAQZjQ5EFpVGvb/9y9839B9+1JX7Jr//G2d/tyKcd6lkUSwlTo6VBwqptXMIBhVNe4WNKYxNLGKjSmXFTHFJiBTNHg1KCHQ6eGcKQrh3zWA7RCLDx7+lwx2dWEpKvK23qjvL13pmBGfT1RUN0zzKircsr1j2Gvj67fO8o2IoJwYbMHgm/9QnXDvPiilN+yaNYr3yIAWPnI8dVtXUM7e/oGyIGFSEKYKkTDR56xYJ+DfS+iM0ejSK0I0ARyFFxNYOZx99ajY0srca7pqlFxeswDgzioWwjC+9vhIhhjPDdV785N4ekbP7V0/ZZdyBN27NBobjbX/eDomiPduad6+gZJk7WkSPP5neEuCO9vRoGgFgHCiLUOQOgMMM53ohKVvlSWx//n9ZEgZGRJeP+yhqAV+tYWY6n6+NyU2t32V1esIyID5mCw9prNB9yXN37Yu27z0TWtnbldfTlDJpcBgQ2k/QqCIFyUMOCAFKrrmzArnn+67etXrKWWFgZagAfJlvo2kSRuePTtGzuy9JeZofzK/qHiDCYdXIYkmRAEQbg4MgcGs0KCc1yTjHfOmJZ65NVNc/+eiAweYIUHyZ6d/O5gjWYyCsA3jnDDnmeObyJCAmwZLIYQBEG4KDIHIuMkarXDuee/uOrS5zcspXTwAyYQlUaN/g/MJmAQbn1HEQAAAABJRU5ErkJggg==";
var logoImage = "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";
const SS_BITMAP = 0x0000000E;
const SS_NOTIFY = 0x00000100;
const SS_NOPREFIX = 0x00000080;



const TRANSPARENT = 1;
const OPAQUE = 2;
const COLOR_BACKGROUND = 1;

var promise = require('promise');var GM = require('_GenericMarshal');var MessagePump = require('win-message-pump');
var rich = GM.CreateNativeProxy('Msftedit.dll');
var SHM = GM.CreateNativeProxy('Shlwapi.dll');SHM.CreateMethod('SHCreateMemStream');
var gdip = GM.CreateNativeProxy('Gdiplus.dll');
gdip.CreateMethod('GdipBitmapSetResolution');
gdip.CreateMethod('GdipCreateBitmapFromStream');
gdip.CreateMethod('GdipCreateBitmapFromScan0');
gdip.CreateMethod('GdipCreateHBITMAPFromBitmap');
gdip.CreateMethod('GdipDisposeImage');
gdip.CreateMethod('GdipDrawImageRectI');
gdip.CreateMethod('GdipFree');
gdip.CreateMethod('GdipLoadImageFromStream');
gdip.CreateMethod('GdipGetImageGraphicsContext');
gdip.CreateMethod('GdipGetImageHorizontalResolution');
gdip.CreateMethod('GdipGetImagePixelFormat');
gdip.CreateMethod('GdipGetImageVerticalResolution');
gdip.CreateMethod('GdipSetInterpolationMode');
gdip.CreateMethod('GdipSetSmoothingMode');
gdip.CreateMethod('GdiplusStartup');
gdip.CreateMethod('GdiplusShutdown');


function SCALE(val, dpi)
{
    var factor = val / 96;
    return (dpi * factor);
}
function string_RGB(s)
{
    var ret = RGB(0, 0, 0);
    try
    {
        var t = s.split(',');
        ret = RGB(parseInt(t[0]), parseInt(t[1]), parseInt(t[2]));
    }
    catch (z)
    {
    }
    return (ret);
}
function RGB(r, g, b)
{
    return (r | (g << 8) | (b << 16));
}
function gdip_RGB(r, g, b)
{
    if (g != null && b != null)
    {
        return (b | (g << 8) | (r << 16));
    }
    else
    {
        var _r = (r & 0xFF);
        var _g = ((r >> 8) & 0xFF);
        var _b = ((r >> 16) & 0xFF);
        return (RGB(_b, _g, _r));
    }
}

function CENTER(w, cx, cw)
{
    var a = cw / 2;
    var b = w / 2;
    return (Math.floor(cx + (a - b)));
}
function pump_onTimeout(pump)
{
    pump.promise.resolve();
    pump.close();
}
function pump_onExit()
{
    console.info1('message pump exited');
    this.promise.resolve();
}
function pump_onMessage(msg)
{
    switch (msg.message)
    {
        case WM_COMMAND:
            switch(msg.wparam)
            {
                case 0xFFF6: // Title strip: press-drag starts a native move loop on the borderless card
                    if (!this._dragm) { try { this._user32.CreateMethod('SendMessageW'); } catch (exdm) { } this._dragm = true; }
                    if (this._dragm) { try { this._user32.SendMessageW(this._HANDLE, 0x00A1, 2, 0); } catch (exd) { } }
                    break;
                case 0xFFF3: // OK
                case 0xFFF5: // Close
                    if (this.timeout != null) { clearTimeout(this.timeout); this.timeout = null; }
                    this.promise.resolve();
                    this.close();
                    break;
            }
            break;
        case WM_SETFOCUS:
            // No editable controls anywhere in the Next skin: refuse focus so nothing can ever show a caret.
            { var rg = GM.CreateVariable(4); rg.toBuffer().writeInt32LE(1); return (rg); }
        case WM_CLOSE:
            if (this.timeout != null) { clearTimeout(this.timeout); this.timeout = null; }
            this.promise.resolve();
            this.close();
            break;
        case WM_CTLCOLORSTATIC:
        case WM_CTLCOLOREDIT:
            {
                var hdcStatic = msg.wparam;
                this._gdi32.SetTextColor(hdcStatic, this.options.foreground);
                this._gdi32.SetBkColor(hdcStatic, this.options.background);
                return (this.brush);
            }
        case WM_CREATE:
            break;
        case WM_WINDOWPOSCHANGING:
            if (this._HANDLE)
            {
                var sh = require('monitor-info')._shcore;
                if (sh != null)
                {
                    var hmon = require('monitor-info')._user32.MonitorFromWindow(this._HANDLE, MONITOR_DEFAULTTOPRIMARY);
                    if (hmon && hmon.Val == 0) break; // No physical monitor (virtual WinDisc surface): keep current DPI
                    var xdpi = GM.CreateVariable(4);
                    var ydpi = GM.CreateVariable(4);
                    sh.GetDpiForMonitor(hmon, 0, xdpi, ydpi);

                    this.dpi = xdpi.toBuffer().readUInt32LE();
                    msg.lparam_raw.Deref(ptrsize == 4 ? 16 : 24, 4).toBuffer().writeInt32LE(SCALE(440, this.dpi));
                    msg.lparam_raw.Deref(ptrsize == 4 ? 20 : 28, 4).toBuffer().writeInt32LE(SCALE(260, this.dpi));

                    var ret = GM.CreatePointer();
                    ret.increment(0, true);
                    return (ret);
                }
            }
            break;
        case WM_SIZE:
            {
                // Layout children on genuine size changes only (WM_SIZE never fires on window MOVES,
                // WM_WINDOWPOSCHANGED did and corrupted the layout while dragging). Client rect from
                // GetClientRect is authoritative inside WM_SIZE.
                if (this._HANDLE == null) break;
                var crect = GM.CreateVariable(16);
                this._user32.GetClientRect(this._HANDLE, crect);
                var cw = crect.toBuffer().readInt32LE(8);
                var ch = crect.toBuffer().readInt32LE(12);
                var dpi = this.dpi;
                if (cw != (cw | 0) || cw < SCALE(100, dpi) || cw > SCALE(4000, dpi)) cw = SCALE(424, dpi);
                if (ch != (ch | 0) || ch < SCALE(100, dpi) || ch > SCALE(4000, dpi)) ch = SCALE(248, dpi);
                if (this.layoutCw == cw && this.layoutCh == ch) break; // Already laid out at this size
                this.cw = cw; this.ch = ch;
                this._addAsyncMethodCall(this._user32.BeginDeferWindowPos.async, [6]).then(function (HDWP)
                {
                    this.pump._user32.DeferWindowPos(HDWP, this.pump._avatar, 0, SCALE(16, this.pump.dpi), SCALE(14, this.pump.dpi), SCALE(28, this.pump.dpi), SCALE(28, this.pump.dpi), SWP_NOZORDER | SWP_SHOWWINDOW);
                    this.pump._user32.DeferWindowPos(HDWP, this.pump._title, 0, SCALE(52, this.pump.dpi), SCALE(17, this.pump.dpi), this.cw - SCALE(110, this.pump.dpi), SCALE(24, this.pump.dpi), SWP_NOZORDER | SWP_SHOWWINDOW);
                    this.pump._user32.DeferWindowPos(HDWP, this.pump._closebtn, 0, this.cw - SCALE(44, this.pump.dpi), SCALE(14, this.pump.dpi), SCALE(28, this.pump.dpi), SCALE(28, this.pump.dpi), SWP_NOZORDER | SWP_SHOWWINDOW);
                    this.pump._user32.DeferWindowPos(HDWP, this.pump._hair, 0, 0, SCALE(56, this.pump.dpi), this.cw, SCALE(1, this.pump.dpi), SWP_NOZORDER | SWP_SHOWWINDOW);
                    this.pump._user32.DeferWindowPos(HDWP, this.pump._captionHwnd, 0, SCALE(16, this.pump.dpi), SCALE(72, this.pump.dpi), this.cw - SCALE(32, this.pump.dpi), this.ch - SCALE(136, this.pump.dpi), SWP_NOZORDER | SWP_SHOWWINDOW);
                    this.pump._user32.DeferWindowPos(HDWP, this.pump._button, 0, SCALE(24, this.pump.dpi), this.ch - SCALE(52, this.pump.dpi), this.cw - SCALE(48, this.pump.dpi), SCALE(36, this.pump.dpi), SWP_NOZORDER | SWP_SHOWWINDOW);
                    this.pump._addAsyncMethodCall(this.pump._user32.InvalidateRect.async, [this.pump._HANDLE, 0, 1]);
                    this.pump._addAsyncMethodCall(this.pump._user32.EndDeferWindowPos.async, [HDWP]).then(function (r)
                    {
                        if (r != null && r.Val != null && r.Val == 0) return;
                        this.pump.layoutCw = this.pump.cw; this.pump.layoutCh = this.pump.ch;
                    }).parentPromise.pump = this.pump;
                }).parentPromise.pump = this;
            }
            break;
        default:
            break;
    }
}
function pump_onHwnd(h)
{
    this._HANDLE = h;
    this._ARROW = this._user32.LoadCursorA(0, IDC_ARROW);

    this._addAsyncMethodCall(this._user32.SetClassLongPtrA.async, [h, GCLP_HCURSOR, this._ARROW]);

    this._addCreateWindowEx(0, GM.CreateVariable('STATIC', { wide: true }), GM.CreateVariable('NONE', { wide: true }), WS_VISIBLE | WS_CHILD | SS_BITMAP | SS_REALSIZECONTROL,
        SCALE(16, this.dpi), SCALE(14, this.dpi), SCALE(28, this.dpi), SCALE(28, this.dpi), h, 0xFFF1, 0, 0).then(function (h)
        {
            this.pump._avatar = h;
            if (this.pump.options != null && this.pump.options.bitmap != null)
            {
                this.pump._addAsyncMethodCall(this.pump._user32.SendMessageW.async, [h, STM_SETIMAGE, IMAGE_BITMAP, this.pump.options.bitmap.Deref()]);
            }
        }).parentPromise.pump = this;
    this._addCreateWindowEx(0, GM.CreateVariable('STATIC', { wide: true }), GM.CreateVariable(this.translations.Title, { wide: true }), WS_VISIBLE | WS_CHILD | SS_LEFT | SS_NOPREFIX | SS_NOTIFY,
        SCALE(52, this.dpi), SCALE(17, this.dpi), SCALE(330, this.dpi), SCALE(24, this.dpi), h, 0xFFF6, 0, 0).then(function (h)
        {
            this.pump._title = h;
            this.pump._addAsyncMethodCall(this.pump._user32.SendMessageW.async, [h, WM_SETFONT, this.pump.titlefont, 1]);
        }).parentPromise.pump = this;
    this._addCreateWindowEx(0, GM.CreateVariable('STATIC', { wide: true }), GM.CreateVariable('', { wide: true }), WS_VISIBLE | WS_CHILD | SS_BITMAP | SS_REALSIZECONTROL | SS_NOTIFY,
        SCALE(396, this.dpi), SCALE(14, this.dpi), SCALE(28, this.dpi), SCALE(28, this.dpi), h, 0xFFF5, 0, 0).then(function (h)
        {
            this.pump._closebtn = h;
            if (this.pump.options.closebitmap != null) { this.pump._addAsyncMethodCall(this.pump._user32.SendMessageW.async, [h, STM_SETIMAGE, IMAGE_BITMAP, this.pump.options.closebitmap.Deref()]); }
        }).parentPromise.pump = this;
    this._addCreateWindowEx(0, GM.CreateVariable('STATIC', { wide: true }), GM.CreateVariable('', { wide: true }), WS_VISIBLE | WS_CHILD | SS_BITMAP | SS_REALSIZECONTROL,
        0, SCALE(56, this.dpi), SCALE(440, this.dpi), SCALE(1, this.dpi), h, 0xFFF7, 0, 0).then(function (h)
        {
            this.pump._hair = h;
            if (this.pump.options.hairbitmap != null) { this.pump._addAsyncMethodCall(this.pump._user32.SendMessageW.async, [h, STM_SETIMAGE, IMAGE_BITMAP, this.pump.options.hairbitmap.Deref()]); }
        }).parentPromise.pump = this;
    this._addCreateWindowEx(0, GM.CreateVariable('STATIC', { wide: true }), GM.CreateVariable(this.translations.Caption, { wide: true }), WS_VISIBLE | WS_CHILD | SS_LEFT,
        SCALE(16, this.dpi), SCALE(72, this.dpi), SCALE(408, this.dpi), SCALE(132, this.dpi), h, 0xFFF4, 0, 0).then(function (h)
        {
            this.pump._captionHwnd = h;
            this.pump._addAsyncMethodCall(this.pump._user32.SendMessageW.async, [h, WM_SETFONT, this.pump.font, 1]);
            if (this.pump.messages.length > 1)
            {
                this.pump._addAsyncMethodCall(this.pump._user32.SetWindowTextW.async, [h, GM.CreateVariable(this.pump.messages.join('\r\n'), { wide: true })]);
            }
        }).parentPromise.pump = this;
    this._addCreateWindowEx(0, GM.CreateVariable('STATIC', { wide: true }), GM.CreateVariable('', { wide: true }), WS_VISIBLE | WS_CHILD | SS_BITMAP | SS_REALSIZECONTROL | SS_NOTIFY,
        SCALE(24, this.dpi), SCALE(208, this.dpi), SCALE(392, this.dpi), SCALE(36, this.dpi), h, 0xFFF3, 0, 0).then(function (h)
        {
            this.pump._button = h;
            if (this.pump.options.okbitmap != null) { this.pump._addAsyncMethodCall(this.pump._user32.SendMessageW.async, [h, STM_SETIMAGE, IMAGE_BITMAP, this.pump.options.okbitmap.Deref()]); }
        }).parentPromise.pump = this;
}
function makeBitmap(b64str, bgcolor)
{
    var raw = Buffer.from(b64str, 'base64');
    var nbuff = GM.CreateVariable(raw.length);
    raw.copy(nbuff.toBuffer());
    var istream = SHM.SHCreateMemStream(nbuff, raw.length);
    var pimage = GM.CreatePointer();
    var hbitmap = GM.CreatePointer();
    gdip.GdipCreateBitmapFromStream(istream, pimage);
    if (pimage == null || pimage.Val == 0) return null;
    gdip.GdipCreateHBITMAPFromBitmap(pimage.Deref(), hbitmap, bgcolor);
    return hbitmap;
}

function createLocal(title, caption, username, options)
{
    if (options == null) { options = {}; }
    if (!options.b64Image) { options.b64Image = logoImage; }
    if (!options.translations)
    {
        options.translations =
            {
                OK: 'OK',
                Caption: caption
            };
    }
    if (!options.translations.Title) { options.translations.Title = title; }
    // LAB-DIAG3: ensure numeric colors regardless of what arrived over IPC
    if (typeof options.background != 'number') { options.background = 0x00F0F0F0; }
    if (typeof options.foreground != 'number') { options.foreground = 0x00000000; }
    if (!options.font) { options.font = 'Segoe UI'; }
    if (!options.background) { options.background = 0x2D2723; }   // #23272D site dark surface (BGR)
    if (!options.foreground) { options.foreground = 0xFFFFFF; }

    var ret = new promise(promise.defaultInit);
    ret.messages = [options.translations.Caption];
    ret.opt =
    {
        window:
        {
            winstyles: MessagePump.WindowStyles.WS_VISIBLE | MessagePump.WindowStyles.WS_POPUP,
            x: 300, y: 300, left: 0, right: 300, width: 580, height: 295, title: title, background: options.background
        },
    };
    //winstyles: MessagePump.WindowStyles.WS_VISIBLE | MessagePump.WindowStyles.WS_BORDER | MessagePump.WindowStyles.WS_CAPTION | MessagePump.WindowStyles.WS_SYSMENU,

    ret.opt.window.dpi = 96;
    var sh = require('monitor-info')._shcore;
    if (sh != null)
    {
        var primary = require('monitor-info')._user32.MonitorFromWindow(0, MONITOR_DEFAULTTOPRIMARY);
        if (primary && primary.Val != 0)
        {
            var xdpi = require('_GenericMarshal').CreateVariable(4);
            var ydpi = require('_GenericMarshal').CreateVariable(4);

            sh.GetDpiForMonitor(primary, 0, xdpi, ydpi);
            ret.opt.window.dpi = xdpi.toBuffer().readUInt32LE();
        }
        console.info1('DPI of Primary Display is: ' + ret.opt.window.dpi);
    }
    //ret.opt.window.dpi = 216;
    ret.opt.window.width = SCALE(440,ret.opt.window.dpi);
    ret.opt.window.height = SCALE(260, ret.opt.window.dpi);

    var rect = GM.CreateVariable(16);
    var startupinput = require('_GenericMarshal').CreateVariable(24);
    ret.gdipToken = require('_GenericMarshal').CreatePointer();
    ret.pump = new MessagePump(ret.opt);
    ret.pump.dpi = ret.opt.window.dpi;
    ret.pump.messages = ret.messages;

    if (ret.pump._user32.SystemParametersInfoA(SPI_GETWORKAREA, 0, rect, 0).Val != 0)
    {
        var r = { x: rect.toBuffer().readInt32LE(0), y: rect.toBuffer().readInt32LE(4), w: rect.toBuffer().readInt32LE(8), h: rect.toBuffer().readInt32LE(12) };
        r.w = r.w - r.x;
        r.h = r.h - r.y;
        ret.opt.window.x = CENTER(ret.opt.window.width, r.x, r.w);
        ret.opt.window.y = CENTER(ret.opt.window.height, r.y, r.h);
        console.info1('Primary Display: ' + JSON.stringify(r));
        console.info1('   => x: ' + ret.opt.window.x + ', y: ' + ret.opt.window.y);
    }

    ret.pump.autoAccept = false;
    ret.pump.promise = ret;
    ret.pump.brush = ret.pump._gdi32.CreateSolidBrush(options.background);
    ret.pump.translations = options.translations;
    ret.pump.username = username;
    ret.pump.options = options;
    ret.pump.font = ret.pump._gdi32.CreateFontW(SCALE(20, ret.pump.dpi), 0, 0, 0, FW_DONTCARE, 0, 0, 0, DEFAULT_CHARSET, OUT_DEFAULT_PRECIS, CLIP_DEFAULT_PRECIS, DEFAULT_QUALITY, DEFAULT_PITCH | FF_SWISS, GM.CreateVariable(options.font, { wide: true }));
    ret.pump.buttonfont = ret.pump._gdi32.CreateFontW(SCALE(15, ret.pump.dpi), 0, 0, 0, FW_DONTCARE, 0, 0, 0, DEFAULT_CHARSET, OUT_DEFAULT_PRECIS, CLIP_DEFAULT_PRECIS, DEFAULT_QUALITY, DEFAULT_PITCH | FF_SWISS, GM.CreateVariable(options.font, { wide: true }));
    ret.pump.titlefont = ret.pump._gdi32.CreateFontW(SCALE(15, ret.pump.dpi), 0, 0, 0, FW_SEMIBOLD, 0, 0, 0, DEFAULT_CHARSET, OUT_DEFAULT_PRECIS, CLIP_DEFAULT_PRECIS, DEFAULT_QUALITY, DEFAULT_PITCH | FF_SWISS, GM.CreateVariable(options.font, { wide: true }));
    try
    {
        if (!options.startupdone)
        {
            startupinput.toBuffer().writeUInt32LE(1);
            gdip.GdiplusStartup(ret.gdipToken, startupinput, 0);
            options.startupdone = true;
        }
        options.closebitmap = makeBitmap(closeIconImage, options.background);
        options.hairbitmap = makeBitmap(hairLineImage, options.background);
        options.okbitmap = makeBitmap(okButtonImage, options.background);
    }
    catch (exbm) { }

    if (options.b64Image)
    {
        startupinput.toBuffer().writeUInt32LE(1);
        gdip.GdiplusStartup(ret.gdipToken, startupinput, 0);

        var raw = Buffer.from(options.b64Image, 'base64');

        var nbuff = require('_GenericMarshal').CreateVariable(raw.length);
        raw.copy(nbuff.toBuffer());
        var istream = SHM.SHCreateMemStream(nbuff, raw.length);

        var pimage = require('_GenericMarshal').CreatePointer();
        var hbitmap = require('_GenericMarshal').CreatePointer();
        var status = gdip.GdipCreateBitmapFromStream(istream, pimage);
        status = gdip.GdipCreateHBITMAPFromBitmap(pimage.Deref(), hbitmap, options.background); // RGB(0, 54, 105);
        if (status.Val == 0)
        {
            options.bitmap = hbitmap;
            var format = GM.CreateVariable(4);
            console.info1('PixelFormatStatus: ' + gdip.GdipGetImagePixelFormat(pimage.Deref(), format).Val);
            console.info1('PixelFormat: ' + format.toBuffer().readInt32LE());
            var nb = GM.CreatePointer();

            console.info1('FromScan0: ' + gdip.GdipCreateBitmapFromScan0(SCALE(192, ret.pump.dpi), SCALE(192, ret.pump.dpi), 0, format.toBuffer().readInt32LE(), 0, nb).Val);

            var REAL_h = GM.CreateVariable(4);
            var REAL_w = GM.CreateVariable(4);
            console.info1('GetRes_W: ' + gdip.GdipGetImageHorizontalResolution(pimage.Deref(), REAL_w).Val);
            console.info1('GetRes_H: ' + gdip.GdipGetImageVerticalResolution(pimage.Deref(), REAL_h).Val);
            console.info1('Source DPI: ' + REAL_w.toBuffer().readFloatLE() + ' X ' + REAL_h.toBuffer().readFloatLE());
            console.info1('SetRes: ' + gdip.GdipBitmapSetResolution(nb.Deref(), REAL_w.toBuffer().readFloatLE(), REAL_h.toBuffer().readFloatLE()).Val);

            var graphics = GM.CreatePointer();
            console.info1('GdipGetImageGraphicsContext: ' + gdip.GdipGetImageGraphicsContext(nb.Deref(), graphics).Val);
            console.info1('GdipSetSmoothingMode: ' + gdip.GdipSetSmoothingMode(graphics.Deref(), SmoothingModeAntiAlias).Val);
            console.info1('InterpolationModeBicubic: ' + gdip.GdipSetInterpolationMode(graphics.Deref(), InterpolationModeBicubic).Val);
            console.info1('DrawImage: ' + gdip.GdipDrawImageRectI(graphics.Deref(), pimage.Deref(), 0, 0, SCALE(192, ret.pump.dpi), SCALE(192, ret.pump.dpi)).Val);

            var scaledhbitmap = GM.CreatePointer();
            console.info1('GetScaledHBITMAP: ' + gdip.GdipCreateHBITMAPFromBitmap(nb.Deref(), scaledhbitmap, gdip_RGB(options.background)).Val);
            options.bitmap = scaledhbitmap;

            console.info1('ImageDispose: ' + gdip.GdipDisposeImage(pimage.Deref()).Val);
        }
    }

    ret.pump.on('message', pump_onMessage);
    ret.pump.on('hwnd', pump_onHwnd);
    ret.pump.on('exit', pump_onExit);

    if (options.timeout != null)
    {
        ret.pump.timeout = setTimeout(pump_onTimeout, options.timeout, ret.pump);
    }
    ret.close = function close()
    {
        this.pump.close();
    }
    ret.addMessage = function addMessage(msg)
    {
        this.messages.push(msg);
        if (this.pump._HANDLE && this.pump._captionHwnd)
        {
            if (this.pump.timeout != null)
            {
                clearTimeout(this.pump.timeout);
                this.pump.timeout = setTimeout(pump_onTimeout, this.pump.options.timeout, this.pump);
            }
            this.pump._addAsyncMethodCall(this.pump._user32.SetWindowTextW.async, [this.pump._captionHwnd, GM.CreateVariable(this.messages.join('\r\n'), { wide: true })]);
            this.pump._user32.PostMessageA(this.pump._HANDLE, WM_USER, 0, 0);
        }
    }
    return (ret);
}

function create(title, caption, username, options)
{
    if (username == null) { username = ''; }
    if (options == null) { options = {}; }
    if (options.uid == null) { options.uid = require('user-sessions').consoleUid(); }
    if (options.background != null && typeof (options.background == 'string')) { options.background = string_RGB(options.background); }
    if (options.foreground != null && typeof (options.foreground == 'string')) { options.foreground = string_RGB(options.foreground); }

    var self = require('user-sessions').getProcessOwnerName(process.pid).tsid;
    if (self != 0)
    {
        if(options.uid == self)
        {
            // No need to dispatch, we can do this locally
            return (createLocal(title, caption, username, options));
        }
        else
        {
            // Need to dispatch, but we don't have enough permissions to do that
            var ret = new promise(promise.defaultInit);
            ret.reject('Insufficient permission to dispatch to different user session');
            return (ret);
        }
    }
    if (options.uid == 0)
    {
        // TSID 0 doesn't have access to draw on the desktop
        var ret = new promise(promise.defaultInit);
        ret.reject('Cannot create dialog on this session');
        return (ret);
    }

    // Need to dispatch to user session to display dialog
    var ret = new promise(promise.defaultInit);
    ret._qmsg = [];
    ret._childready = false;
    ret.options = { launch: { module: 'win-dialog', method: '_child', args: [] }, uid: options.uid };
    // Pushed-module dispatch fix: forward the CURRENT module source to the child under a fresh name; embedded binaries only.
    if (typeof getJSModule == 'function') { try { ret.options.modules = [{ name: 'win-dialog-dispatch', script: getJSModule('win-dialog') }]; ret.options.launch.module = 'win-dialog-dispatch'; } catch (exgm) { } }

    ret._ipc = require('child-container').create(ret.options);
    ret._ipc.master = ret;
    ret._ipc.once('exit', function () { console.info1('dialog child exited'); });
    ret._ipc.on('ready', function ()
    {
        this.master._childready = true;
        this.descriptorMetadata = 'win-dialog';
        this.message({ command: 'dialog', title: title, caption: caption, username: username, options: options });
        while(this.master._qmsg.length>0)
        {
            this.message({ command: 'appendMessage', message: this.master._qmsg.shift() });
        }
    });
    ret._ipc.on('message', function (msg)
    {
        try
        {
            switch (msg.command)
            {
                case 'ok':
                    this.master.resolve(msg.always);
                    break;
                case 'log':
                    console.log(msg.text);
                    break;
                default:
                    break;
            }
        }
        catch (ff)
        {
        }
    });
    ret.close = function close()
    {
        this._ipc.exit();
    }
    ret.addMessage = function addMessage(msg)
    {
        if(this._childready)
        {
            this._ipc.message({ command: 'appendMessage', message: msg });
        }
        else
        {
            this._qmsg.push(msg);
        }
    }
    return (ret);
}

function getScaledImage(b64, width, height, background)
{
    var startupinput = require('_GenericMarshal').CreateVariable(24);
    var gdipToken = require('_GenericMarshal').CreatePointer();

    startupinput.toBuffer().writeUInt32LE(1);
    gdip.GdiplusStartup(gdipToken, startupinput, 0);

    var raw = Buffer.from(b64, 'base64');
    var nbuff = require('_GenericMarshal').CreateVariable(raw.length);
    raw.copy(nbuff.toBuffer());
    var istream = SHM.SHCreateMemStream(nbuff, raw.length);

    var pimage = require('_GenericMarshal').CreatePointer();
    var hbitmap = require('_GenericMarshal').CreatePointer();
    var status = gdip.GdipCreateBitmapFromStream(istream, pimage);
    status = gdip.GdipCreateHBITMAPFromBitmap(pimage.Deref(), hbitmap, RGB(0, 54, 105));
    if (status.Val == 0)
    {
        var format = GM.CreateVariable(4);
        console.info1('PixelFormatStatus: ' + gdip.GdipGetImagePixelFormat(pimage.Deref(), format).Val);
        console.info1('PixelFormat: ' + format.toBuffer().readInt32LE());
        var nb = GM.CreatePointer();

        console.info1('FromScan0: ' + gdip.GdipCreateBitmapFromScan0(width, height, 0, format.toBuffer().readInt32LE(), 0, nb).Val);

        var REAL_h = GM.CreateVariable(4);
        var REAL_w = GM.CreateVariable(4);
        console.info1('GetRes_W: ' + gdip.GdipGetImageHorizontalResolution(pimage.Deref(), REAL_w).Val);
        console.info1('GetRes_H: ' + gdip.GdipGetImageVerticalResolution(pimage.Deref(), REAL_h).Val);
        console.info1('Source DPI: ' + REAL_w.toBuffer().readFloatLE() + ' X ' + REAL_h.toBuffer().readFloatLE());
        console.info1('SetRes: ' + gdip.GdipBitmapSetResolution(nb.Deref(), REAL_w.toBuffer().readFloatLE(), REAL_h.toBuffer().readFloatLE()).Val);

        var graphics = GM.CreatePointer();
        console.info1('GdipGetImageGraphicsContext: ' + gdip.GdipGetImageGraphicsContext(nb.Deref(), graphics).Val);
        console.info1('GdipSetSmoothingMode: ' + gdip.GdipSetSmoothingMode(graphics.Deref(), SmoothingModeAntiAlias).Val);
        console.info1('InterpolationModeBicubic: ' + gdip.GdipSetInterpolationMode(graphics.Deref(), InterpolationModeBicubic).Val);
        console.info1('DrawImage: ' + gdip.GdipDrawImageRectI(graphics.Deref(), pimage.Deref(), 0, 0, width, height).Val);

        var scaledhbitmap = GM.CreatePointer();
        console.info1('GetScaledHBITMAP: ' + gdip.GdipCreateHBITMAPFromBitmap(nb.Deref(), scaledhbitmap, gdip_RGB(background)).Val);
        console.info1('ImageDispose: ' + gdip.GdipDisposeImage(pimage.Deref()).Val);
        scaledhbitmap._token = gdipToken;
        return (scaledhbitmap);
    }

    return (null);
}
function _child()
{
    global.master = require('child-container');
    global.master.on('message', function (msg)
    {
        switch (msg.command)
        {
            case 'dialog':
                global.dialogPromise = createLocal(msg.title, msg.caption, msg.username, msg.options);
                global.dialogPromise.then(function (always)
                {
                    global.master.message({ command: 'ok' });
                }, function (msg)
                {
                    global.master.message({ command: 'ok' });
                }).finally(function (msg)
                {
                    process._exit();
                });
                break;
            case 'appendMessage':
                if (global.dialogPromise)
                {
                    global.dialogPromise.addMessage(msg.message);
                }
                break;
        }
    });
}

module.exports =
    {
        create: create, _child: _child
    };    
