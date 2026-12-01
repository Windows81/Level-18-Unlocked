// device detection
let isMobile = false;
if(/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|ipad|iris|kindle|Android|Silk|lge |maemo|midp|mmp|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows (ce|phone)|xda|xiino/i.test(navigator.userAgent)
    || /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(navigator.userAgent.substr(0,4))) {
    isMobile = true;
}
var winNav = window.navigator;
var vendorName = winNav.vendor;
var UA = winNav.userAgent;
var isWebkit = !!UA.match(/WebKit/i);
let isIOs = /\b(iPad|iPhone|iPod)\b/.test(winNav.userAgent);
var isOpera = (!!window.opr && !!opr.addons) || !!window.opera || navigator.userAgent.indexOf(' OPR/') >= 0;
var isFirefox = typeof InstallTrigger !== 'undefined';
let isIEedge = winNav.userAgent.indexOf("Edge") > -1;
var isChromium = window.chrome;
let isIOSChrome = winNav.userAgent.match("CriOS");
var isSafari = isIOs && isWebkit && !UA.match(/CriOS/i) && !UA.match(/OPiOS/i) && !UA.match(/FxiOS/i);

var specialCharactersArray = ["@",".","_","-"];
var pageRangeCharactersArray = ["0","1","2","3","4","5","6","7","8","9","-",","," "];
var numericCharactersArray = ["0","1","2","3","4","5","6","7","8","9"];
var alphanumericCharactersArray = ["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","x","y","w","z",
    "A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","X","Y","W","Z"];

var fileUpload;
var fileName = "";
var extension;

// WI 4051: the three document-input methods (Browse, Drag-and-drop, Enter a URL) are mutually
// exclusive. gpUploadMethod.current is 'file' | 'url' | null (null = neither engaged, both sides
// enabled). See gpEnterFileMode()/gpEnterUrlMode()/gpClearMethodIfEmpty() below.
var gpUploadMethod = { current: null };

$('document').ready(function() {

    // "Install this app / Add to Home Screen" popup suppressed per Task 3638.
    // Customers reported this popup interfering with SSO logout redirects on mobile
    // and appearing unwanted on portal pages (lpl.goprint.cloud, uhawaii.goprint.cloud, etc.).
    if (false && typeof Cookies !== "undefined" && isMobile) {
        // Handle message to add to home screen

        $("#popup-add-to-home-screen .wrap .close").on("click touchstart", function () {
            $("#popup-add-to-home-screen").fadeOut();
        });

        $("#popup-add-to-home-screen-safari .wrap .close").on("click touchstart", function () {
            $("#popup-add-to-home-screen-safari").fadeOut();
        });

        $("#popup-add-to-home-screen-firefox .wrap .close").on("click touchstart", function () {
            $("#popup-add-to-home-screen-firefox").fadeOut();
        });

        $("#popup-add-to-home-screen .wrap .options #add-home-remind-me").on("click touchstart", function () {
            Cookies.set("add-home-remind-me", 'yes');
            $("#popup-add-to-home-screen").fadeOut();
        });

        $("#popup-add-to-home-screen-safari .wrap .options #add-home-remind-me-safari").on("click touchstart", function () {
            Cookies.set("add-home-remind-me", 'yes');
            $("#popup-add-to-home-screen-safari").fadeOut();
        });

        $("#popup-add-to-home-screen-firefox .wrap .options #add-home-remind-me-firefox").on("click touchstart", function () {
            Cookies.set("add-home-remind-me", 'yes');
            $("#popup-add-to-home-screen-firefox").fadeOut();
        });

        $("#popup-add-to-home-screen .wrap .options #add-home-dont-ask").on("click touchstart", function () {
            Cookies.set("add-home-remind-me", 'no');
            $("#popup-add-to-home-screen").fadeOut();
        });

        $("#popup-add-to-home-screen-safari .wrap .options #add-home-dont-ask-safari").on("click touchstart", function () {
            Cookies.set("add-home-remind-me", 'no');
            $("#popup-add-to-home-screen-safari").fadeOut();
        });

        $("#popup-add-to-home-screen-firefox .wrap .options #add-home-dont-ask-firefox").on("click touchstart", function () {
            Cookies.set("add-home-remind-me", 'no');
            $("#popup-add-to-home-screen-firefox").fadeOut();
        });

        let remindMeLater = Cookies.get("add-home-remind-me");

        if (remindMeLater !== undefined && remindMeLater === "no") {
            $("#popup-add-to-home-screen").css("display", "none");
            $("#popup-add-to-home-screen-safari").css("display", "none");
            $("#popup-add-to-home-screen-firefox").css("display", "none");
        } else if (!isIOSChrome && (isChromium !== null &&
            typeof isChromium !== "undefined" &&
            vendorName === "Google Inc." &&
            isOpera === false &&
            isIEedge === false)) { // is Chrome

            $("#popup-add-to-home-screen-safari").css("display", "none");
            $("#popup-add-to-home-screen-firefox").css("display", "none");
            $("#popup-add-to-home-screen").fadeIn("slow", function () {
                $("#popup-add-to-home-screen").css("display", "fixed");
            });
            $("#popup-add-to-home-screen .wrap .message.chrome").css("display", "block");
            $("#popup-add-to-home-screen .wrap .message.safari").css("display", "none");
            $("#popup-add-to-home-screen .wrap .message.opera").css("display", "none");
            $("#popup-add-to-home-screen .wrap .message.firefox").css("display", "none");
        } else if (isSafari) {

            $("#popup-add-to-home-screen").css("display", "none");
            $("#popup-add-to-home-screen-firefox").css("display", "none");
            $("#popup-add-to-home-screen-safari").fadeIn("slow", function () {
                $("#popup-add-to-home-screen-safari").css("display", "fixed");
            });
            $("#popup-add-to-home-screen-safari .wrap .message.safari").css("display", "block");
        } else if (isOpera) {

            $("#popup-add-to-home-screen-safari").css("display", "none");
            $("#popup-add-to-home-screen-firefox").css("display", "none");
            $("#popup-add-to-home-screen").fadeIn("slow", function () {
                $("#popup-add-to-home-screen").css("display", "fixed");
            });
            $("#popup-add-to-home-screen .wrap .message.chrome").css("display", "none");
            $("#popup-add-to-home-screen .wrap .message.safari").css("display", "none");
            $("#popup-add-to-home-screen .wrap .message.opera").css("display", "block");
            $("#popup-add-to-home-screen .wrap .message.firefox").css("display", "none");
        } else if (isFirefox) {

            $("#popup-add-to-home-screen").css("display", "none");
            $("#popup-add-to-home-screen-safari").css("display", "none");
            $("#popup-add-to-home-screen-firefox").fadeIn("slow", function () {
                $("#popup-add-to-home-screen-firefox").css("display", "fixed");
            });
            $("#popup-add-to-home-screen-firefox .wrap .message.firefox").css("display", "block");
        } else {
            $("#popup-add-to-home-screen-safari").css("display", "none");
            $("#popup-add-to-home-screen-firefox").css("display", "none");
            $("#popup-add-to-home-screen").css("display", "none");
        }
    } else {
        $("#popup-add-to-home-screen-safari").css("display", "none");
        $("#popup-add-to-home-screen-firefox").css("display", "none");
        $("#popup-add-to-home-screen").css("display", "none");
    }

    $('#number-copies').focusout(function() {
        var number = $('#number-copies').val();
        if(number > 200) {
            $('#number-copies').val("200");
        } else if(number < 1) {
            $('#number-copies').val("1");
        }
    });

    // ADA fix (WI 3778 / ENG-006 residual): announce the resulting copies count via the always-on
    // baseline announcer (window.gpA11yBaselineAnnounce, shipped by a parallel task — call
    // defensively). Skipped when the value is unchanged at the floor/ceiling so read-aloud doesn't
    // re-announce "1 copies" / "200 copies" on every extra click once clamped.
    $('#number-copies-decrease').click(function() {
        var number = $('#number-copies').val();
        if(number <= 1) {
            $('#number-copies').val("1");
        } else {
            var newValue = +number - 1;
            $('#number-copies').val(newValue);
            if (window.gpA11yBaselineAnnounce) { window.gpA11yBaselineAnnounce(newValue + ' copies'); }
        }
    });

    // Timeout dialog handlers - "Yes" button (upload another)
    $('#timeout-upload-another').on('click touchstart', function () {
        // Ensure all modals are hidden before navigation
        $("#timeOutDialog").modal('hide');
        $("#loading").modal('hide');
        $("#processing").modal('hide');
        $('#cloudPID').val("");

        if($('#isSSO').val() === "true") {
            location.href = "/action/secure/SSOUploadAction";
        } else if($('#isGuest').val() === "true") {
            location.href = "/action/user/netZcoreCloudPrinting/UserUploadAction" + ($("#send-release-code:checked").length == 1 ? "?guestEmail=" + ($("#email-guest").val() !== undefined ? $("#email-guest").val() : "") : "");
        } else {
            location.href = "/action/user/netZcoreCloudPrinting/UserUploadAction";
        }
    });

    // Timeout dialog handlers - "No" button (go home)
    $('#timeout-go-home').on('click touchstart', function () {
        // Ensure all modals are hidden before navigation
        $("#timeOutDialog").modal('hide');
        $("#loading").modal('hide');
        $("#processing").modal('hide');
        $('#cloudPID').val("");

        var deviceID = $('#deviceIDParam').val();
        var siteCode = $('#siteCodeParam').val();
        var customerID = $('#customerIDParam').val();

        let parameters = "";
        if($('#isHoldForPayment').val() === "false") {
            if ($("#allCustomers").val() === "") {
                if (deviceID !== undefined && deviceID.length > 0 && deviceID.indexOf('http') === -1) {
                    parameters += "deviceID=" + encodeURIComponent(deviceID) + "&";
                }
                if (siteCode !== undefined && siteCode.length > 0 && siteCode.indexOf('http') === -1) {
                    parameters += "siteCode=" + encodeURIComponent(siteCode) + "&";
                }
                if (customerID !== undefined && customerID.length > 0 && customerID.indexOf('http') === -1) {
                    parameters += "customerID=" + encodeURIComponent(customerID) + "&";
                }
            }
            // Redirect through logout action to handle SSO properly
            location.href = "/action/user/netZcoreCloudPrinting/LogoutAction" + (parameters.length > 0 ? "?" + parameters : "");
        } else {
            if($('#isSSO').val() === "true") {
                location.href = "/action/secure/SSOLogoutAction";
            } else {
                location.href = "/action/user/netZcoreCloudPrinting/LogoutAction";
            }
        }
    });

    // ADA fix (WI 3778 / ENG-006 residual): see #number-copies-decrease above — same announce
    // contract, defensive call, skipped when clamped at the 200 ceiling.
    $('#number-copies-increase').click(function() {
        var number = $('#number-copies').val();
        if(number >= 200) {
            $('#number-copies').val("200");
        } else {
            var newValue = +number + 1;
            $('#number-copies').val(newValue);
            if (window.gpA11yBaselineAnnounce) { window.gpA11yBaselineAnnounce(newValue + ' copies'); }
        }
    });

    /*$('.btn-toggle-color .color, .btn-toggle-color-app .color').click(function() {
        $('#color').val('color');
        $('.btn-toggle-color .black-white, .btn-toggle-color-app .black-white').removeClass('selected');
        $('.btn-toggle-color .color, .btn-toggle-color-app .color').addClass('selected');
    });

    $('.btn-toggle-color .black-white, .btn-toggle-color-app .black-white').click(function() {
        $('#color').val('black-white');
        $('.btn-toggle-color .color, .btn-toggle-color-app .color').removeClass('selected');
        $('.btn-toggle-color .black-white, .btn-toggle-color-app .black-white').addClass('selected');
    });*/

    $('.btn-toggle-pages .all, .btn-toggle-pages-app .all').click(function() {
        $('#all-odd-even').val('all');
        $('.btn-toggle-pages .odd, .btn-toggle-pages-app .odd').removeClass('selected');
        $('.btn-toggle-pages .even, .btn-toggle-pages-app .even').removeClass('selected');
        $('.btn-toggle-pages .all, .btn-toggle-pages-app .all').addClass('selected');
    });

    $('.btn-toggle-pages .odd, .btn-toggle-pages-app .odd').click(function() {
        $('#all-odd-even').val('odd');
        $('.btn-toggle-pages .even, .btn-toggle-pages-app .even').removeClass('selected');
        $('.btn-toggle-pages .all, .btn-toggle-pages-app .all').removeClass('selected');
        $('.btn-toggle-pages .odd, .btn-toggle-pages-app .odd').addClass('selected');
    });

    $('.btn-toggle-pages .even, .btn-toggle-pages-app .even').click(function() {
        $('#all-odd-even').val('even');
        $('.btn-toggle-pages .odd, .btn-toggle-pages-app .odd').removeClass('selected');
        $('.btn-toggle-pages .all, .btn-toggle-pages-app .all').removeClass('selected');
        $('.btn-toggle-pages .even, .btn-toggle-pages-app .even').addClass('selected');
    });

    $('#pages-range input[type=radio]').change(function() {
        var value = $(this).val();

        if(value == 'range') {
            $('#page-range').attr('required', 'true');
        } else {
            $('#page-range').removeAttr('required', 'false');
        }
    });

    /*$("#upload-container, #upload-container-app").on('click touchstart', function() {
        uploadButtonClicked = false;
        $('#file-upload').click();
        return false;
    });

    $("#select-files-button-tap, #select-files-button").on('click touchstart', function() {
        uploadButtonClicked = true;
        $('#file-upload').click();
        return false;
    });*/

    // ADA fix (ADO 3778): the select-files element is now a real <button>. Mouse clicks
    // still reach the visually-hidden file input overlay (CSS: opacity:0; z-index:9999) and
    // open the native file picker, so the button click handler typically fires only for
    // keyboard activation (Enter / Space on the focused button). The file input itself is
    // removed from the tab order (tabindex="-1" + aria-hidden) to avoid the duplicate
    // "non-visible Choose File" button that confused screen readers (ADO 3778 issue #6).
    // Guard against rapid double-fire (mouse click that somehow reaches the button + native
    // click) by debouncing within a short window.
    var lastSelectFilesClick = 0;
    $(document).on('click', '#select-files-button, #select-files-button-tap', function (e) {
        if ($(this).prop('disabled')) return;   // WI 4051: disabled while a URL has been entered
        var now = Date.now();
        if (now - lastSelectFilesClick < 400) return;   // dedup against the overlay click
        lastSelectFilesClick = now;
        $('#file-upload').trigger('click');
    });

    // ADA fix (ADO 3778 / ENG-007): the drag-drop zone (#upload-container / #upload-container-app)
    // is now keyboard-operable (tabindex="0" role="button" in the JSP). Enter or Space opens the
    // native file picker, mirroring a click on the Browse button. Space's default page-scroll is
    // prevented. Delegated so it also works when the zone is toggled between selected/not-selected.
    $(document).on('keydown', '#upload-container, #upload-container-app', function (e) {
        if ($(this).attr('aria-disabled') === 'true') return;   // WI 4051: disabled while a URL has been entered
        if (e.which === 13 || e.which === 32 || e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
            e.preventDefault();
            $('#file-upload').trigger('click');
        }
    });

    if($("#website-url").length > 0) {
        // WI 4051 fix: this used to CALL resetFileArea() immediately and bind its (undefined)
        // return value — .bind('input', undefined) never actually attached a handler, so typing a
        // URL never reset the file area. gpOnWebsiteUrlInput() (below) now owns that behavior plus
        // the WI 4051 mutual-exclusivity logic, bound as a proper handler reference.
        $("#website-url").bind('input', gpOnWebsiteUrlInput);
    }
    const MIN_WAITING_TIME = 1000;
    var currentScrollPosition = 0;

    $("#upload-container, #upload-container-app").on('drag dragstart dragend dragover dragenter dragleave drop', function(e) {
        e.preventDefault();
        e.stopPropagation();
    }).on('dragover dragenter', function() {
        $("#upload-container, #upload-container-app").addClass('is-dragover');
    }).on('dragleave dragend drop', function() {
        $("#upload-container, #upload-container-app").removeClass('is-dragover');
    }).on('drop', function(e) {

        // WI 4051: ignore a drop while the drop zone is disabled (a URL has been entered).
        if ($(this).attr('aria-disabled') === 'true') {
            e.preventDefault();
            e.stopPropagation();
            return;
        }

        fileUpload = e.originalEvent.dataTransfer.files[0];
        var fileNameSplit = fileUpload.name.split('.');
        extension = fileNameSplit[fileNameSplit.length - 1];

        if(extension === "xlsShan"
            || extension === "xlsxShan") {
            e.preventDefault();
            e.stopPropagation();

            $(".error-message .username-required, .error-message-app .username-required").hide();
            $(".error-message .enter-valid-url, .error-message-app .enter-valid-url").hide();
            $(".error-message .select-file, .error-message-app .select-file").hide();
            $(".error-message .file-size, .error-message-app .file-size").hide();
            $(".error-message .file-type-error, .error-message-app .file-type-error").hide();
            $(".error-message .empty-file, .error-message-app .empty-file").hide();
            $(".error-message .file-quantity, .error-message-app .file-quantity").hide();
            $(".error-message .password-length, .error-message-app .password-length").hide();
            $(".error-message .username-length, .error-message-app .username-length").hide();
            $(".error-message .guest-email, .error-message-app .guest-email").hide();
            $(".error-message .excel-file, .error-message-app .excel-file").show();

            $("#excel-file-name").html(fileUpload.name);

            $("#loading").modal('hide');
            $(".error-message, .error-message-app").slideUp();
            $(".error-message, .error-message-app").slideDown();
            resetFileArea();

            fileUpload = undefined;
        } else if(e.originalEvent.dataTransfer.files.length > 1) {
            e.preventDefault();
            e.stopPropagation();

            $(".error-message .username-required, .error-message-app .username-required").hide();
            $(".error-message .enter-valid-url, .error-message-app .enter-valid-url").hide();
            $(".error-message .select-file, .error-message-app .select-file").hide();
            $(".error-message .file-size, .error-message-app .file-size").hide();
            $(".error-message .file-type-error, .error-message-app .file-type-error").hide();
            $(".error-message .empty-file, .error-message-app .empty-file").hide();
            $(".error-message .file-quantity, .error-message-app .file-quantity").show();
            $(".error-message .password-length, .error-message-app .password-length").hide();
            $(".error-message .username-length, .error-message-app .username-length").hide();
            $(".error-message .guest-email, .error-message-app .guest-email").hide();
            $(".error-message .excel-file, .error-message-app .excel-file").hide();

            $("#loading").modal('hide');
            $(".error-message, .error-message-app").slideUp();
            $(".error-message, .error-message-app").slideDown();
            resetFileArea();

        } else if(fileUpload.type != "image/png"
            && fileUpload.type != "image/jpeg"
            && fileUpload.type != "image/gif"
            && fileUpload.type != "text/plain"
            && fileUpload.type != "application/pdf"
            && fileUpload.type != "image/bmp"
            && extension.toLowerCase() != "doc"
            && extension.toLowerCase() != "docx"
            && extension.toLowerCase() != "xls"
            && extension.toLowerCase() != "xlsx"
            && extension.toLowerCase() != "log"
            && extension.toLowerCase() != "dot"
            && extension.toLowerCase() != "dotx"
            && extension.toLowerCase() != "docm"
            && extension.toLowerCase() != "rtf"
            && extension.toLowerCase() != "wpd"
            && extension.toLowerCase() != "xlsm"
            && extension.toLowerCase() != "xlsb"
            && extension.toLowerCase() != "xlt"
            && extension.toLowerCase() != "xltx"
            && extension.toLowerCase() != "xltm"
            && extension.toLowerCase() != "csv"
            && extension.toLowerCase() != "ppt"
            && extension.toLowerCase() != "pptx"
            && extension.toLowerCase() != "pptm"
            && extension.toLowerCase() != "pps"
            && extension.toLowerCase() != "ppsx"
            && extension.toLowerCase() != "ppsm"
            && extension.toLowerCase() != "pot"
            && extension.toLowerCase() != "potx"
            && extension.toLowerCase() != "odt"
            && extension.toLowerCase() != "odp"
            && extension.toLowerCase() != "ods"
            && extension.toLowerCase() != "jpg"
            && extension.toLowerCase() != "jpeg"
            && extension.toLowerCase() != "jfi"
            && extension.toLowerCase() != "jif"
            && extension.toLowerCase() != "tiff"
            && extension.toLowerCase() != "webp"
            && extension.toLowerCase() != "tif"
            && extension.toLowerCase() != "heic"
            && extension.toLowerCase() != "bmp") {

            e.preventDefault();
            e.stopPropagation();

            $(".error-message .username-required, .error-message-app .username-required").hide();
            $(".error-message .enter-valid-url, .error-message-app .enter-valid-url").hide();
            $(".error-message .select-file, .error-message-app .select-file").hide();
            $(".error-message .file-size, .error-message-app .file-size").hide();
            $(".error-message .file-type-error, .error-message-app .file-type-error").show();
            $(".error-message .file-quantity, .error-message-app .file-quantity").hide();
            $(".error-message .password-length, .error-message-app .password-length").hide();
            $(".error-message .username-length, .error-message-app .username-length").hide();
            $(".error-message .guest-email, .error-message-app .guest-email").hide();
            $(".error-message .excel-file, .error-message-app .excel-file").hide();
            $(".error-message .empty-file, .error-message-app .empty-file").hide();
            fileUpload = undefined;
            $('#upload-container .selected, #upload-container-app .selected').hide();

            if(isMobile) {
                $('#upload-container-app').slideUp();
                $('#upload-container .not-selected.mobile-only, #upload-container-app .not-selected.mobile-only').show();
            } else {
                $('#upload-container .not-selected.desktop-only, #upload-container-app .not-selected.desktop-only').show();
            }

            $('#upload-container-app .selected').hide();

            $("#loading").modal('hide');
            $(".error-message, .error-message-app").slideUp();
            $(".error-message, .error-message-app").slideDown();
            resetFileArea()

        } else if(fileUpload !== undefined && fileUpload.size > $("#maxFileSize").val()) {

            fileUpload = undefined;
            $(".error-message .username-required, .error-message-app .username-required").hide();
            $(".error-message .enter-valid-url, .error-message-app .enter-valid-url").hide();
            $(".error-message .select-file, .error-message-app .select-file").hide();
            $(".error-message .file-size, .error-message-app .file-size").show();
            $(".error-message .file-type-error, .error-message-app .file-type-error").hide();
            $(".error-message .file-quantity, .error-message-app .file-quantity").hide();
            $(".error-message .password-length, .error-message-app .password-length").hide();
            $(".error-message .username-length, .error-message-app .username-length").hide();
            $(".error-message .guest-email, .error-message-app .guest-email").hide();
            $(".error-message .excel-file, .error-message-app .excel-file").hide();
            $(".error-message .empty-file, .error-message-app .empty-file").hide();

            $("#loading").modal('hide');
            $(".error-message, .error-message-app").slideUp();
            $(".error-message, .error-message-app").slideDown();
            resetFileArea()
        } else if (fileUpload !== undefined && fileUpload.size === 0) {

            fileUpload = undefined;
            $(".error-message .username-required, .error-message-app .username-required").hide();
            $(".error-message .enter-valid-url, .error-message-app .enter-valid-url").hide();
            $(".error-message .select-file, .error-message-app .select-file").hide();
            $(".error-message .file-size, .error-message-app .file-size").hide();
            $(".error-message .file-type-error, .error-message-app .file-type-error").hide();
            $(".error-message .file-quantity, .error-message-app .file-quantity").hide();
            $(".error-message .password-length, .error-message-app .password-length").hide();
            $(".error-message .username-length, .error-message-app .username-length").hide();
            $(".error-message .guest-email, .error-message-app .guest-email").hide();
            $(".error-message .excel-file, .error-message-app .excel-file").hide();
            $(".error-message .empty-file, .error-message-app .empty-file").show();

            $("#loading").modal('hide');
            $(".error-message, .error-message-app").slideUp();
            $(".error-message, .error-message-app").slideDown();
            resetFileArea()
        } else {
            changeFile();
            // WI 3778 ENG-019 (v5): the mouse drag-and-drop success path used to call changeFile() with
            // NO confirmation at all — announce the selection the same way the Browse/keyboard picker
            // path does. See announceFileSelected() (shared by both paths so they can't diverge again).
            announceFileSelected();
        }

    });

    $('#file-upload').change(function(){
        $('#cloudPID').val('');
        fileUpload = document.getElementById('file-upload').files[0];

        $('#file-upload').attr("title", "File chosen: " + fileUpload.name + ". Click to choose another file.");

        var fileNameSplit = fileUpload.name.split('.');
        extension = fileNameSplit[fileNameSplit.length - 1];
        if(extension === "xlsShan"
            || extension === "xlsxShan") {

            $(".error-message .username-required, .error-message-app .username-required").hide();
            $(".error-message .enter-valid-url, .error-message-app .enter-valid-url").hide();
            $(".error-message .select-file, .error-message-app .select-file").hide();
            $(".error-message .file-size, .error-message-app .file-size").hide();
            $(".error-message .file-type-error, .error-message-app .file-type-error").hide();
            $(".error-message .empty-file, .error-message-app .empty-file").hide();
            $(".error-message .file-quantity, .error-message-app .file-quantity").hide();
            $(".error-message .password-length, .error-message-app .password-length").hide();
            $(".error-message .username-length, .error-message-app .username-length").hide();
            $(".error-message .guest-email, .error-message-app .guest-email").hide();
            $(".error-message .excel-file, .error-message-app .excel-file").show();

            $("#excel-file-name").html(fileUpload.name);

            $("#loading").modal('hide');
            $(".error-message, .error-message-app").slideUp();
            $(".error-message, .error-message-app").slideDown();
            resetFileArea();

        } else if(fileUpload.type != "image/png"
            && fileUpload.type != "image/jpeg"
            && fileUpload.type != "image/gif"
            && fileUpload.type != "text/plain"
            && fileUpload.type != "application/pdf"
            && fileUpload.type != "image/bmp"
            && extension.toLowerCase() != "doc"
            && extension.toLowerCase() != "docx"
            && extension.toLowerCase() != "xls"
            && extension.toLowerCase() != "xlsx"
            && extension.toLowerCase() != "log"
            && extension.toLowerCase() != "dot"
            && extension.toLowerCase() != "dotx"
            && extension.toLowerCase() != "docm"
            && extension.toLowerCase() != "rtf"
            && extension.toLowerCase() != "wpd"
            && extension.toLowerCase() != "xlsm"
            && extension.toLowerCase() != "xlsb"
            && extension.toLowerCase() != "xlt"
            && extension.toLowerCase() != "xltx"
            && extension.toLowerCase() != "xltm"
            && extension.toLowerCase() != "csv"
            && extension.toLowerCase() != "ppt"
            && extension.toLowerCase() != "pptx"
            && extension.toLowerCase() != "pptm"
            && extension.toLowerCase() != "pps"
            && extension.toLowerCase() != "ppsx"
            && extension.toLowerCase() != "ppsm"
            && extension.toLowerCase() != "pot"
            && extension.toLowerCase() != "potx"
            && extension.toLowerCase() != "odt"
            && extension.toLowerCase() != "odp"
            && extension.toLowerCase() != "ods"
            && extension.toLowerCase() != "jpg"
            && extension.toLowerCase() != "jpeg"
            && extension.toLowerCase() != "jfi"
            && extension.toLowerCase() != "jif"
            && extension.toLowerCase() != "tiff"
            && extension.toLowerCase() != "webp"
            && extension.toLowerCase() != "tif"
            && extension.toLowerCase() != "heic"
            && extension.toLowerCase() != "bmp") {

            $(".error-message .username-required, .error-message-app .username-required").hide();
            $(".error-message .enter-valid-url, .error-message-app .enter-valid-url").hide();
            $(".error-message .select-file, .error-message-app .select-file").hide();
            $(".error-message .file-size, .error-message-app .file-size").hide();
            $(".error-message .file-type-error, .error-message-app .file-type-error").show();
            $(".error-message .file-quantity, .error-message-app .file-quantity").hide();
            $(".error-message .password-length, .error-message-app .password-length").hide();
            $(".error-message .username-length, .error-message-app .username-length").hide();
            $(".error-message .guest-email, .error-message-app .guest-email").hide();
            $(".error-message .excel-file, .error-message-app .excel-file").hide();
            $(".error-message .empty-file, .error-message-app .empty-file").hide();

            fileUpload = undefined;
            $('#upload-container .selected, #upload-container-app .selected').hide();

            if(isMobile) {
                $('#upload-container-app').slideUp();
                $('#upload-container .not-selected.mobile-only, #upload-container-app .not-selected.mobile-only').show();
            } else {
                $('#upload-container .not-selected.desktop-only, #upload-container-app .not-selected.desktop-only').show();
            }

            $('#upload-container-app .selected').hide();

            $("#loading").modal('hide');
            $(".error-message, .error-message-app").slideUp();
            $(".error-message, .error-message-app").slideDown();
            resetFileArea()
        } else if(fileUpload !== undefined && fileUpload.size > $("#maxFileSize").val()) {

            fileUpload = undefined;
            $(".error-message .username-required, .error-message-app .username-required").hide();
            $(".error-message .enter-valid-url, .error-message-app .enter-valid-url").hide();
            $(".error-message .select-file, .error-message-app .select-file").hide();
            $(".error-message .file-size, .error-message-app .file-size").show();
            $(".error-message .file-type-error, .error-message-app .file-type-error").hide();
            $(".error-message .file-quantity, .error-message-app .file-quantity").hide();
            $(".error-message .password-length, .error-message-app .password-length").hide();
            $(".error-message .username-length, .error-message-app .username-length").hide();
            $(".error-message .guest-email, .error-message-app .guest-email").hide();
            $(".error-message .excel-file, .error-message-app .excel-file").hide();
            $(".error-message .empty-file, .error-message-app .empty-file").hide();

            $("#loading").modal('hide');
            $(".error-message, .error-message-app").slideUp();
            $(".error-message, .error-message-app").slideDown();
            resetFileArea()
        } else if (fileUpload !== undefined && fileUpload.size === 0) {

            fileUpload = undefined;
            $(".error-message .username-required, .error-message-app .username-required").hide();
            $(".error-message .enter-valid-url, .error-message-app .enter-valid-url").hide();
            $(".error-message .select-file, .error-message-app .select-file").hide();
            $(".error-message .file-size, .error-message-app .file-size").hide();
            $(".error-message .file-type-error, .error-message-app .file-type-error").hide();
            $(".error-message .file-quantity, .error-message-app .file-quantity").hide();
            $(".error-message .password-length, .error-message-app .password-length").hide();
            $(".error-message .username-length, .error-message-app .username-length").hide();
            $(".error-message .guest-email, .error-message-app .guest-email").hide();
            $(".error-message .excel-file, .error-message-app .excel-file").hide();
            $(".error-message .empty-file, .error-message-app .empty-file").show();

            $("#loading").modal('hide');
            $(".error-message, .error-message-app").slideUp();
            $(".error-message, .error-message-app").slideDown();
            resetFileArea()
        } else {
            changeFile();
            // WI 3778 ENG-019 (v4/v5): confirm the selection on EVERY picker path (Browse button, the
            // drag-and-drop zone's keyboard path, and now the mouse drop path too — see the 'drop'
            // handler above) via the shared announceFileSelected().
            announceFileSelected();
        }

    });

    window.getCookie = function(name) {
        var match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
        if (match) return match[2];
    }

    $('#u-guest').on("keydown",function (e) {
        if (e.which == 13) {

            $('#guest-user-password').modal('hide');
            preContinueUploading();
            return false;
        }
    });

    $('#u-guest').on("keyup",function (e) {
        let value = $(this).val();
        let newValue = "";
        let hasInvalidChar = false;

        for (var i = 0; i < value.length; i++) {
            if(alphanumericCharactersArray.includes(value.charAt(i))
            || specialCharactersArray.includes(value.charAt(i))
            || numericCharactersArray.includes(value.charAt(i))) {
                newValue = newValue + value.charAt(i);
            } else {
                hasInvalidChar = true;
            }
        }

        if(hasInvalidChar) {
            $('#username-no-special-characters').slideDown();
        } else {
            $('#username-no-special-characters').slideUp();
        }

        $(this).val(newValue);

    });

    $('#p-guest').on("keydown",function (e) {
        if (e.which == 13) {
            $('#guest-user-password').modal('hide');
            continueUploading();
            // uploadGuest();
            return false;
        }
    });

    $('#p-guest').on("keyup",function (e) {

        let value = $(this).val();
        let newValue = "";
        let hasInvalidChar = false;

        if ((!$('#p-guest').hasClass('alphanumeric'))) {
            for (var i = 0; i < value.length; i++) {
                if(numericCharactersArray.includes(value.charAt(i))) {
                    newValue = newValue + value.charAt(i);
                } else {
                    hasInvalidChar = true;
                }
            }

            if(hasInvalidChar) {
                $('#passcode-only-numeric').slideDown();
            } else {
                $('#passcode-only-alphanumeric').slideUp();
                $('#passcode-only-numeric').slideUp();
            }

            $(this).val(newValue);
        } else {
            for (var i = 0; i < value.length; i++) {
                if(alphanumericCharactersArray.includes(value.charAt(i))
                || numericCharactersArray.includes(value.charAt(i))) {
                    newValue = newValue + value.charAt(i);
                } else {
                    hasInvalidChar = true;
                }
            }

            if(hasInvalidChar) {
                $('#passcode-only-alphanumeric').slideDown();
            } else {
                $('#passcode-only-numeric').slideUp();
                $('#passcode-only-alphanumeric').slideUp();
            }

            $(this).val(newValue);
        }
    });

    /*$("#page-range").on("keydown",function (e) {
        let restrictedCharactersArray = ["0","1","2","3","4","5","6","7","8","9","-",","," "];

        if (restrictedCharactersArray.includes(String.fromCharCode(e.keyCode))
            || e.which === 188
            || e.which === 189
            || e.which === 109
            || e.which === 10
            || e.which === 8
            || e.which === 9
            || e.which === 46
            || e.which === 32) {
            $('#page-range-format').slideUp();
            return true;
        } else {
            $('#page-range-format').slideDown();
            return false;
        }
    });*/

    $("#page-range").on("keyup", function(e) {
        let value = $(this).val();

        let newValue = "";
        let hasInvalidChar = false;
        for (var i = 0; i < value.length; i++) {
            if(pageRangeCharactersArray.includes(value.charAt(i))) {
                newValue = newValue + value.charAt(i);
            } else {
                hasInvalidChar = true;
            }
        }

        if(hasInvalidChar) {
            $('#page-range-format').slideDown();
        } else {
            $('#page-range-format').slideUp();
        }

        $(this).val(newValue);
    })

    $('#dialog-ok-guest').on('click', function() {
        uploadGuest();
    });

    // WI 4126: the Colour/B&W radios (and whether they are shown) are rendered ONCE from the device the
    // page was loaded for (session deviceID: scanned QR printer, or the customer's first printer when the
    // SSO entry carried none). The SSO printer drop-down does not re-render them. Remember that device so
    // the request builder can tell whether the radios still belong to the printer being uploaded to.
    window.gpUploadPageDeviceID = $("#deviceID").val();
    window.gpColorChosenByUser = false;
    // WI 4142: remember the printer's ColorAsDefault exactly as the page rendered it (i.e. which
    // radio is checked before any click/keyboard interaction can change it), so a later reset can
    // restore the control to it instead of leaving whatever the patron last picked.
    window.gpUploadPageColorDefault = $('[name="color"]:checked').val();

    $("#color-wrap").on("click", function (){
        window.gpColorChosenByUser = true;
        $("#color").attr('checked', true);
        $("#color").prop('checked', true);
        $("#monochrome").attr('checked', false);
        $("#monochrome").prop('checked', false);
        $("#color-wrap").addClass("gradient-text-color-field");
    });

    $("#monochrome-wrap").on("click", function (){
        window.gpColorChosenByUser = true;
        $("#color").attr('checked', false);
        $("#color").prop('checked', false);
        $("#monochrome").attr('checked', true);
        $("#monochrome").prop('checked', true);
        $("#color-wrap").removeClass("gradient-text-color-field");
    });
    // WI 4126: keyboard users change the radio without a label click (arrow keys) — count that as a choice too.
    $('input[type="radio"][name="color"]').on("change", function (){
        window.gpColorChosenByUser = true;
    });

    // WI 4126: send an explicit Color only when the radios describe the printer being uploaded to — i.e. the
    // target printer is the one the page was rendered for, or the user explicitly chose Colour/B&W. Otherwise
    // OMIT the parameter so the server applies the SELECTED printer's ColorAsDefault (UploadFile only
    // defaults when the parameter is empty). Fixes Colour printers receiving Color=false after the printer
    // was switched in the SSO drop-down (page rendered for a B&W-default printer).
    // Applies ONLY to pages that have the radio markup and the #deviceID hidden field (UploadSection.jsp /
    // SSOUploadSection.jsp). Other pages that share this script (e.g. netZPrint.jsp, hidden #color input)
    // keep their previous behaviour exactly: legacyValue is what the caller used to send.
    window.gpAppendColor = function (formData, legacyValue) {
        var hasRadioMarkup = $('input[type="radio"][name="color"]').length > 0 && $("#deviceID").length > 0;
        if (!hasRadioMarkup) {
            formData.append("Color", legacyValue);
            return;
        }
        var targetDeviceID = $("#deviceID").val();
        var radiosBelongToTarget = (window.gpUploadPageDeviceID !== undefined && window.gpUploadPageDeviceID !== ''
            && targetDeviceID === window.gpUploadPageDeviceID);
        if (window.gpColorChosenByUser === true || radiosBelongToTarget) {
            formData.append("Color", ($('[name="color"]:checked').val() === "color"));
        }
    };

    // WI 4142: after a successful upload, everything else on this form (copies, page range, duplex)
    // is reset back to the page's rendered defaults, but the Colour/B&W radios were not — the old
    // reset line was `$('.btn-toggle-color .color, .btn-toggle-color-app .color').click();`, a
    // leftover from a legacy button-based control that only exists on netZPrint.jsp; its click
    // handlers are commented out above (see ~line 233) and `.btn-toggle-color` matches nothing on
    // UploadSection.jsp/SSOUploadSection.jsp, so it was a silent no-op. Left uncorrected, a one-off
    // Monochrome choice (gpColorChosenByUser=true) stuck for every later upload in the same page
    // session, because window.gpAppendColor above honors gpColorChosenByUser once it is set. This
    // restores both the radios and gpColorChosenByUser to how the page was rendered. The toggleClass
    // also keeps #color-wrap's "gradient-text-color-field" highlight in step with the radio — that
    // class is otherwise only maintained by the two click handlers above, so resetting the radio
    // alone would leave the highlight stale. No-op on pages with no colour radios (e.g. netZPrint.jsp,
    // which uses a hidden #color input instead) or before the ready-block above has run once.
    window.gpResetColorToPageDefault = function () {
        if ($('input[type="radio"][name="color"]').length === 0
            || window.gpUploadPageColorDefault === undefined) { return; }
        var wantColor = (window.gpUploadPageColorDefault === "color");
        $("#color").prop('checked', wantColor).attr('checked', wantColor);
        $("#monochrome").prop('checked', !wantColor).attr('checked', !wantColor);
        $("#color-wrap").toggleClass("gradient-text-color-field", wantColor);
        window.gpColorChosenByUser = false;
    };

    // ADA fix (ADO 3778): the Additional Settings toggle is a real <button>; sync aria-expanded
    // for screen readers, and flip the + / - sign in the inline <span aria-hidden> only (preserving
    // the descriptive button label).
    $('#more-settings-toggle').on('click', function () {
        var isOpen = $('#hidden-part').is(':visible');
        $('#hidden-part').slideToggle();
        $(this).attr('aria-expanded', isOpen ? 'false' : 'true');
        var $icon = $(this).find('span[aria-hidden]');
        if ($icon.length === 0) {
            // Backward-compat: legacy DOM where the button is still a div
            var $label = $('#more-settings').find('.label-more-settings-btn').first();
            var current = $label.text();
            var base = current.replace(/\s*[+\-]\s*$/, '');
            $label.text(base + (isOpen ? ' +' : ' -'));
        } else {
            $icon.text(isOpen ? '+' : '-');
        }
    });

    let guestUploadBtnClick = false;

    $('#loginForm').submit(function(e) {

        if($('#login-user').attr("type") === "submit" && !guestUploadBtnClick) {
            if ($("#loading-icon-location").css("display") === "none" || $("#loading-icon-location").length === 0) {
                var username = $('#username').val().toLowerCase();
                var passcode = $('#password').val();
                var error = false;

                $(".error-message .username-required, .error-message-app .username-required").hide();
                $(".error-message .password-required, .error-message-app .password-required").hide();
                $(".error-message .email-required, .error-message-app .email-required").hide();
                $(".error-message .login-failed, .error-message-app .login-failed").hide();
                $("#actionMessageApp").hide();

                if (username === '') {
                    $(".error-message .username-required, .error-message-app .username-required").show();
                    error = true;
                }

                if (passcode === '') {
                    $(".error-message .password-required, .error-message-app .password-required").show();
                    error = true;
                }

                if (error) {
                    $("#loading").modal('hide');
                    $(".error-message, .error-message-app").slideUp();
                    $(".error-message, .error-message-app").slideDown();

                    return false;
                } else {
                    $(".error-message, .error-message-app").hide();
                    $('#loading').modal({backdrop: 'static', keyboard: false});
                    //$('#loginForm').submit();
                    return true;
                }
            }
        } else {
            guestUploadBtnClick = false;
            if ($("#loading-icon-location").css("display") === "none") {
                $('#username').val('');
                $('#passcode').val('');
                $('#loading').modal({backdrop: 'static', keyboard: false})
                $('#isGuest').val('true');
                //$('#loginForm').submit();
                return true;
            }
        }

    });

    $('#login-guest').on('click', function() {
        guestUploadBtnClick = true;

        if($('#login-user').attr("type") === "submit") {
            if ($("#loading-icon-location").css("display") === "none") {
                $('#username').val('');
                $('#passcode').val('');
                $('#loading').modal({backdrop: 'static', keyboard: false})
                $('#isGuest').val('true');
                $('#loginForm').submit();
            }
        }
    });

    $('#password.login-fields').keyup(function(e){
        if(e.keyCode === 13)
        {
            $('#login-user').click();
        }
    });

    if(isMobile) {
        $('.number-selector a').css('line-height', 'unset');
        $('.mobile-only').css('display', 'block');
        $('.desktop-only').css('display', 'none');

        $('#file-upload').css('height', '48px');

        $('.file-selected-container').css('margin-top', '25px');
        $('.file-selected-container .description').css('margin-top', '35px');

        $('#upload-container-app').css('display', 'none');

        $('.box-login-sides-wrap').css('padding', "0");
        // $('.btn-toggle-item-app').removeClass(':hover');
    } else {
        $('.number-selector a').css('line-height', 'unset');
        $('.mobile-only').css('display', 'none');
        $('.desktop-only').css('display', 'block');

        $('.container-upload-app .pages-radio-upload').css('padding-top', '0px');
    }

    $('#passcode').on('keypress', function (e) {
        if(e.which === 13) {
            $('#loginForm').submit();
        }
    });

    // Skip getPrintLocations for SSO flow - it uses populateLocationFromDeviceParams instead
    if ($("#isSSOFlow").val() !== "true") {
        if ($("#device-id-select").length > 0 && $('#deviceIDParam').val() === "" && $("#isCloudPrinting").val() !== "false") {
            //getLocation();
            getPrintLocations()
        } else if ($("#isCloudPrinting").val() === "false") {
            $('#deviceIDParam').val("NOTCLOUDPRINTING");
        }
    }

    $("#find-destination-on-map").on('click', function () {
        mapOpened = true;

        $(".map-pop-up-loading").css("display", "block");
        $("#map-location").css("display", "none");
        $("#location-list").css("display", "none");
        $("#map-pop-up").fadeIn();
        getPrintLocations();
    });

    $("#close-map-pop-up").on('click', function () {
        mapOpened = false;
        $("#map-pop-up").fadeOut();
    });

    $("#location-list-direction").on("click", function () {
        if($("#location-list-direction").attr("onclick") === "") {
            getPostLocation()
        }
    });

    $("#send-release-code").change(function() {
        if(this.checked) {
            $("#email-guest-wrap").slideDown();
        } else {
            $("#email-guest-wrap").slideUp();
        }
    });
});

// Duplicate-submission guard (ADO 3480): a Submit click burst (e.g. after a dropped
// network connection is restored) must not fire several identical upload requests.
// Set just before xhr.send, cleared in onload/ontimeout/onerror.
let uploadRequestInFlight = false;

const uploadFile = function(isPreUpload) {
    if (uploadRequestInFlight) {
        console.log("Upload request already in flight - ignoring duplicate submit");
        return;
    }
    const uploadRequest = function () {
        return new Promise(function(resolve, reject) {

            if((!isPreUpload && ($("#username").val() == "" && $('#showGuestAndPassCode').val() === 'true'))
                || (fileUpload === undefined && $("#website-url").val() !== "" && !isUrlValid($("#website-url").val()))
                || (fileUpload === undefined && $("#website-url").val() === "")
                || (fileUpload !== undefined && fileUpload.size > $("#maxFileSize").val())
                || (fileUpload !== undefined && fileUpload.size === 0)
                || ($("#isSendGuestCode").val() === "true" && !isEmailValid($("#email-guest").val()) && $("#send-release-code:checked").length == 1)) {

                window.scrollTo(0, 0);

                $(".error-message .username-required, .error-message-app .username-required").hide();
                $(".error-message .enter-valid-url, .error-message-app .enter-valid-url").hide();
                $(".error-message .select-file, .error-message-app .select-file").hide();
                $(".error-message .file-size, .error-message-app .file-size").hide();
                $(".error-message .file-type-error, .error-message-app .file-type-error").hide();
                $(".error-message .file-quantity, .error-message-app .file-quantity").hide();
                $(".error-message .password-length, .error-message-app .password-length").hide();
                $(".error-message .username-length, .error-message-app .username-length").hide();
                $(".error-message .excel-file, .error-message-app .excel-file").hide();
                $(".error-message .guest-email, .error-message-app .guest-email").hide();
                $(".error-message .empty-file, .error-message-app .empty-file").hide();

                if($('#showGuestAndPassCode').val() === 'true' && $("#username").val() == "" && fileUpload == undefined && $("#website-url").val() == "") {
                    $(".error-message .username-required, .error-message-app .username-required").show();
                    $(".error-message .select-file, .error-message-app .select-file").show();
                }

                if($('#showGuestAndPassCode').val() === 'true' && $("#username").val() == "" && fileUpload != undefined) {
                    $(".error-message .username-required, .error-message-app .username-required").show();
                    $(".error-message .select-file, .error-message-app .select-file").show();
                }

                if($('#showGuestAndPassCode').val() === 'true' && $("#username").val() === "" && fileUpload !== undefined && fileUpload.size > $("#maxFileSize").val()) {
                    $(".error-message .username-required, .error-message-app .username-required").show();
                    $(".error-message .file-size, .error-message-app .file-size").show();
                }

                if ($('#showGuestAndPassCode').val() === 'true' && $("#username").val() === "" && fileUpload !== undefined && fileUpload.size === 0) {
                    $(".error-message .username-required, .error-message-app .username-required").show();
                    $(".error-message .empty-file, .error-message-app .empty-file").show();
                }

                if($('#showGuestAndPassCode').val() === 'true' && $("#username").val() == "") {
                    $(".error-message .username-required, .error-message-app .username-required").show();
                }

                if($('#showGuestAndPassCode').val() === 'true' && $("#username").val() == "" && $("#website-url").val() != "" && !isUrlValid($("#website-url").val())) {
                    $(".error-message .username-required, .error-message-app .username-required").show();
                    $(".error-message .enter-valid-url, .error-message-app .enter-valid-url").show();
                } else if($("#website-url").val() != "" && !isUrlValid($("#website-url").val())) {
                    $(".error-message .enter-valid-url, .error-message-app .enter-valid-url").show();
                }

                if($("#website-url").val() === "") {
                    if ($('#showGuestAndPassCode').val() === 'true' && fileUpload == undefined) {
                        $(".error-message .select-file, .error-message-app .select-file").show();
                    } else if (fileUpload !== undefined && fileUpload.size > $("#maxFileSize").val()) {
                        $(".error-message .file-size, .error-message-app .file-size").show();
                    } else if (fileUpload === undefined || fileUpload.size === 0) {
                        $(".error-message .empty-file, .error-message-app .empty-file").show();
                    }
                }

                if($("#isSendGuestCode").val() === "true" && !isEmailValid($("#email-guest").val()) && $("#send-release-code:checked").length == 1) {
                    $(".error-message .guest-email, .error-message-app .guest-email").show();
                }

                $("#loading").modal('hide');
                $("#processing").modal('hide');
                $('html, body').animate({
                    scrollTop: $("#error-message-box").offset().top
                }, 1000);
                $(".error-message, .error-message-app").slideUp().slideDown();

            } else {

                $('#guest-user-password').modal('hide');

                if(!isPreUpload
                    && $('#isGuest').val() !== undefined
                    && $('#isGuest').val() == "true") {
                    $("#processing").modal('show');

                    // Set a 2-minute timeout for processing modal - but show error instead of false success
                    setTimeout(function() {
                        if ($("#processing").hasClass('show') && !uploadCompleted) {
                            $("#processing").modal('hide');
                            $("#loading").modal('hide');

                            // Show timeout error instead of false success
                            console.log("Upload timed out after 2 minutes - showing timeout dialog");
                            $("#timeOutDialog").modal('show');
                        }
                    }, 120000); // 2 minutes
                } else {
                    $("#loading").modal('show');
                }

                /*var timeToWait = 0;

                if(!isPreUpload && $('#isGuest').val() != undefined && $('#isGuest').val() == "true") {
                    timeToWait = 7000;
                }*/

                //setTimeout(function () {
                let xhr = new XMLHttpRequest();
                let uploadCompleted = false; // Flag to prevent timeout after upload completes
                let progressTimeoutId = null; // Track progress-based timeout

                // Set a 2-minute timeout as fallback for "File submitted successfully" message
                let submissionTimeoutId = setTimeout(function() {
                    // Only show the message if we're still in processing/loading state AND upload hasn't completed
                    if (!uploadCompleted && ($("#processing").hasClass('show') || $("#loading").hasClass('show'))) {
                        if ($("#processing").hasClass('show')) {
                            $("#processing .modal-body p").html("File submitted successfully. Processing in background...");
                        }
                        if ($("#loading").hasClass('show')) {
                            $(".loader-txt h5").html("File submitted successfully. Processing in background...");
                        }

                        // After 3 seconds, show timeout error instead of false success
                        setTimeout(function() {
                            // Double-check that upload hasn't completed in the meantime
                            if (!uploadCompleted) {
                                $("#processing").modal('hide');
                                $("#loading").modal('hide');

                                // Show timeout error instead of false success
                                console.log("Upload timed out after 2 minutes - showing timeout dialog");
                                $("#timeOutDialog").modal('show');
                            }
                        }, 3000); // 3 seconds
                    }
                }, 120000); // 2 minutes
                try {
                    xhr.open("PUT", "/netzcore/cloudprinting/uploadfile", true);
                } catch (e) {
                    console.log("Ignoring invalid url");
                }
                xhr.timeout = 600000;

                xhr.upload.addEventListener("progress", function(evt) {
                    if (evt.lengthComputable) {
                        var percentComplete = evt.loaded / evt.total;
                        percentComplete = parseInt(percentComplete * 100);
                        console.log(percentComplete);

                        $(".loader-txt h5").html($("#uploading_colon").val() + " " + percentComplete + "%");

                        if (percentComplete === 100) {
                            $(".loader-txt h5").html($("#please_wait_processing_2_msg").val());

                            // Set a 1-minute timeout for progress-based trigger
                            progressTimeoutId = setTimeout(function() {
                                // Only show the message if we're still in processing state AND upload hasn't completed/errored
                                if (!uploadCompleted && ($("#processing").hasClass('show') || $("#loading").hasClass('show'))) {
                                    if ($("#processing").hasClass('show')) {
                                        $("#processing .modal-body p").html("File submitted successfully. Processing in background...");
                                    }
                                    if ($("#loading").hasClass('show')) {
                                        $(".loader-txt h5").html("File submitted successfully. Processing in background...");
                                    }

                                    // After 3 seconds, close the dialog and proceed as successful
                                    setTimeout(function() {
                                        // Double-check upload hasn't completed/errored in the meantime
                                        if (!uploadCompleted) {
                                            $("#processing").modal('hide');
                                            $("#loading").modal('hide');

                                            // Simulate successful response
                                            var mockSuccessResponse = {
                                                success: true,
                                                note: "File submitted successfully",
                                                UploadMessage: "Your file has been submitted and is being processed in the background."
                                            };

                                            // Call the success handler
                                            onUploadFinished({responseText: JSON.stringify(mockSuccessResponse)});
                                        }
                                    }, 3000); // 3 seconds
                                }
                            }, 60000); // 1 minute
                        }

                    }
                }, false);

                xhr.onload = function () {
                    console.log("XMLHttpRequest onload fired - Status: " + this.status + ", Response length: " + xhr.responseText.length);
                    // Mark upload as completed and clear ALL timeouts to prevent false success messages
                    uploadCompleted = true;
                    uploadRequestInFlight = false;
                    $('#submit-file').prop('disabled', false);
                    clearTimeout(submissionTimeoutId);
                    if (progressTimeoutId) {
                        clearTimeout(progressTimeoutId);
                    }

                    if (this.status >= 200 && this.status < 300) {
                        console.log("Calling onUploadFinished with successful response");
                        var success = onUploadFinished(xhr);

                        resolve(success);

                    } else {
                        console.log("request failed", this.status, xhr.statusText);
                        resolve("request_failed");
                    }
                };
                xhr.ontimeout = function (e) {
                    // Mark upload as completed and clear ALL timeouts to prevent false success messages
                    uploadCompleted = true;
                    uploadRequestInFlight = false;
                    $('#submit-file').prop('disabled', false);
                    clearTimeout(submissionTimeoutId);
                    if (progressTimeoutId) {
                        clearTimeout(progressTimeoutId);
                    }
                    console.log("Upload timed out after 10 minutes - status:", this.status, "statusText:", xhr.statusText);

                    // Hide loading/processing modals
                    $("#loading").modal('hide');
                    $("#processing").modal('hide');

                    // Show timeout error dialog
                    $("#timeOutDialog").modal('show');

                    resolve("timed_out");
                };

                xhr.onerror = function (e) {
                    // Mark upload as completed and clear ALL timeouts to prevent false success messages
                    uploadCompleted = true;
                    uploadRequestInFlight = false;
                    $('#submit-file').prop('disabled', false);
                    clearTimeout(submissionTimeoutId);
                    if (progressTimeoutId) {
                        clearTimeout(progressTimeoutId);
                    }
                    console.log("Network error during upload - status:", this.status, "statusText:", xhr.statusText);

                    // Hide loading/processing modals and remove backdrop
                    $("#loading").modal('hide');
                    $("#processing").modal('hide');

                    // Force remove any lingering modal backdrops
                    $('.modal-backdrop').remove();
                    $('body').removeClass('modal-open');

                    // Show network error dialog
                    $('#failDialog').modal('show');
                    $('#fail-reason').html("Network connection error. Please check your internet connection and try again.");

                    resolve("request_failed");
                };

                var formData = new FormData();
                if(!isPreUpload) {

                    //if($('#isGuest').val() == undefined
                    //    || $('#isGuest').val() == "false") {
                    if($('#showGuestAndPassCode').val() !== 'true'
                        && $('#isGuest').val() === 'true'
                        && $('#isDefaultPrintName').val() !== 'true') {
                        formData.append("PrintName", "NetZcoreMobileAuto");
                    } else {
                        formData.append("PrintName", $("#username").val().toLowerCase().replace(/</g, "&lt;").replace(/>/g, "&gt;"));
                    }

                    if($('#isGuest').val() === 'false'
                        || ($('#guest-passcode-option').val() === 'true' || $('#passcode').val() !== "")) {
                        // passcode will not be empty when it is another job for the same guest
                        formData.append("PassCode", $("#passcode").val().replace(/</g, "&lt;").replace(/>/g, "&gt;"));
                    }

                    if(fileUpload === undefined) {
                        formData.append("UrlPrint", $("#website-url").val());
                    } else {
                        formData.append("File", fileUpload);
                    }
                    formData.append("Copies", $("#number-copies").val());
                    formData.append("Duplex", ($('[name="duplex"]:checked').length === 1));
                    window.gpAppendColor(formData, ($('[name="color"]:checked').val() === "color")); // WI 4126
                    formData.append("SiteCode", ($("#deviceID").val()));
                    formData.append("DeviceID", ($("#deviceID").val())); // For scan&print functionality
                    formData.append("Pages", $("#page-range").val()); //if empty it means that it is all pages
                    formData.append("Language", ($("#languageID").val()));
                    //} else {
                    //     formData.append("CloudPID", $("#cloudPID").val().replace(/</g, "&lt;").replace(/>/g, "&gt;"));
                    //}
                } else {
                    if(fileUpload === undefined) {
                        formData.append("UrlPrint", $("#website-url").val());
                    } else {
                        formData.append("File", fileUpload);
                    }

                    // Show the dialog for the guest to input username and passcode
                    // only when showGuest is enabled
                    if($('#showGuestAndPassCode').val() !== 'true' && $('#isGuest').val() === 'true'
                        && $('#isDefaultPrintName').val() !== 'true') {
                        formData.append("PrintName", "NetZcoreMobileAuto");
                    }

                    formData.append("Copies", $("#number-copies").val());
                    formData.append("Duplex", ($('[name="duplex"]:checked').length == 1));
                    formData.append("Color", ($('[name="color"]:checked').length == 1));
                    formData.append("SiteCode", ($("#deviceID").val()));
                    formData.append("DeviceID", ($("#deviceID").val())); // For scan&print functionality
                    formData.append("Pages", $("#page-range").val()); //if empty it means that it is all pages
                    formData.append("Language", ($("#languageID").val()));
                }
                //formData.append("CloudPrintPageAllOddEven", $("#all-odd-even").val());

                if($("#email-guest").val() !== undefined) {
                    formData.append("GuestEmail", $("#email-guest").val());
                }
                formData.append("EmailPrint", "nOtEmaIL");
                formData.append("SessionID", $("#sessionID").val());

                // Add SSO flag if available
                var ssoElement = $("#isSSO");
                var ssoValue = ssoElement.val();
                console.log("DEBUG: isSSO element found:", ssoElement.length > 0);
                console.log("DEBUG: isSSO value:", ssoValue);
                console.log("DEBUG: isSSO value type:", typeof ssoValue);

                if(ssoElement.length > 0 && ssoValue !== undefined && ssoValue !== null && ssoValue !== "") {
                    formData.append("isSSO", ssoValue);
                    console.log("DEBUG: Added isSSO to formData:", ssoValue);
                } else {
                    console.log("DEBUG: isSSO element not found or value is empty/undefined/null");
                    // For debugging, let's add it anyway with a default value if we're on SSO page
                    if(ssoElement.length > 0) {
                        formData.append("isSSO", "true");
                        console.log("DEBUG: Added default isSSO=true to formData");
                    }
                }

                uploadRequestInFlight = true;
                $('#submit-file').prop('disabled', true);
                xhr.send(formData);
                //}, timeToWait);
            }

        });
    }

    uploadRequest().then(function(values) {

        // only reset it if it is a registered user
        if($('#isGuest').val() == undefined
            || $('#isGuest').val() == "false") {
            $("#passcode").val("");
            $("#number-copies").val("1");
            $("#page-range").val("");
            $("#file-upload").val("");

            if(isMobile) {
                $('#upload-container .not-selected.mobile-only, #upload-container-app .not-selected.mobile-only').show();
            } else {
                $('#upload-container .not-selected.desktop-only, #upload-container-app .not-selected.desktop-only').show();
            }

            $("#upload-container .selected, #upload-container-app .selected").hide();
            $(".error-message, .error-message-app").hide();
            window.gpResetColorToPageDefault();
            $('#duplex').prop('checked', false);
            $('#duplex').attr('checked', false);
            fileUpload = undefined;
            // WI 4051 fix-cycle 1 (BLOCKER): this reset unsets fileUpload for the next job but never
            // touched the mutual-exclusivity state — without this, a file-based upload left
            // #website-url permanently disabled (gpUploadMethod.current stuck at 'file') with no UI
            // path back, for the rest of the session.
            gpClearMethodIfEmpty();
            if (values == "timed_out") {
                $("#timeOutDialog").modal('show');
            } else if (values == "request_failed") {
                // Show network error dialog for failed requests
                $('#failDialog').modal('show');
                $('#fail-reason').html("Network connection error. Please check your internet connection and try again.");
            }
        }
    });

}

const onUploadFinished = function(xhr) {
    console.log("Response from: " + xhr.responseURL + ": \n" + xhr.responseText);

    try {
        var jsonObj = JSON.parse(xhr.responseText);
        //var millisecondsToWait = MIN_WAITING_TIME + (fileUpload !== undefined? fileUpload.size / 120 : 0); // about 2.5 minutes + 5 seconds for a 10MB file

        if(jsonObj.success == true) {

            /*if($('#isGuest').val() != undefined
                && $('#isGuest').val() == "true"
                && $('#cloudPID').val() == ""
                && $('#showGuestAndPassCode').val() === 'true') {
                $('#cloudPID').val(jsonObj.CloudPID);

                $('#guest-user-password').on('shown.bs.modal', function () {
                    $('#u-guest').removeAttr("readonly");
                    $('#p-guest').removeAttr("readonly");
                    $('#u-guest').focus();
                    $("#loading").modal('hide');
                    $("#processing").modal('hide');
                });
                $('#guest-user-password').on('hidden.bs.modal', function () {
                    $("#loading").modal('hide');
                    $("#processing").modal('hide');
                });

                $('#guest-user-password').modal('show');

            } else {*/

            $('#successDialog, #successDialog-app').on('shown.bs.modal', function () {
                $('#upload-another-document').focus();
                $("#loading").modal('hide');
                $("#processing").modal('hide');
            });

            $('#successDialog').on('hidden.bs.modal', function () {
                location.href = "/";
                $('#cloudPID').val("");
            });

            $('#upload-another-document').on('click touchstart', function () {
                $("#successDialog-app").modal('hide');
                $('#cloudPID').val("");

                if($('#isSSO').val() === "true") {
                    // SSO: stay on the upload page (same printer pre-selected). A full reload
                    // to /action/secure/SSOUploadAction would bounce the user back to the
                    // branch/printer selection step. The new "Choose a Printer" button on
                    // the upload page is the explicit path back. Reset form state for next upload.
                    fileUpload = undefined;
                    isSubmiting = false;
                    $('#file-upload').val('');
                    $('#browse-file-input').val('');
                    $('#file-content').val('');
                    $('#website-url').val('');
                    $('#submitID').val('');
                    $('#file-selected-name').text('');
                    $('#file-selected-size').text('');
                    // WI 4051 fix-cycle 1 (BLOCKER): this in-place SSO reset clears fileUpload AND
                    // #website-url's value but never reset the mutual-exclusivity state — without
                    // this, #website-url stayed permanently disabled (deadlock) for the rest of the
                    // SSO session after any file-based upload, with no UI path back.
                    gpClearMethodIfEmpty();
                    // WI 4142: this branch stays on the page (no reload) for the next upload, so it
                    // needs the same Colour/B&W restore as the non-SSO reset above — otherwise a
                    // one-off Monochrome choice here silently carries into every later SSO upload too.
                    window.gpResetColorToPageDefault();
                    $('#upload-container-app .selected, #upload-container .selected').hide();
                    // Only show the mobile-only OR desktop-only sibling, never both — the
                    // green box has a fixed 135px height and showing both overflows it.
                    if (isMobile) {
                        $('#upload-container-app .not-selected.mobile-only, #upload-container .not-selected.mobile-only').show();
                        $('#upload-container-app .not-selected.desktop-only, #upload-container .not-selected.desktop-only').hide();
                    } else {
                        $('#upload-container-app .not-selected.desktop-only, #upload-container .not-selected.desktop-only').show();
                        $('#upload-container-app .not-selected.mobile-only, #upload-container .not-selected.mobile-only').hide();
                    }
                    $(".error-message, .error-message-app").slideUp();
                    $('#submit-file').prop('disabled', false);
                    return;
                } else if($('#isGuest').val() === "true" && jsonObj.JobKey != undefined) {
                    location.href = "/action/user/netZcoreCloudPrinting/UserUploadAction?guestJobKey=" + jsonObj.JobKey + "&guestEmail=" + ($("#email-guest").val() !== undefined ? $("#email-guest").val() : "");
                } else if(jsonObj.SubmitID != undefined) {
                    location.href = "/action/user/netZcoreCloudPrinting/UserUploadAction?guestSubmitID=" + jsonObj.SubmitID + "&guestEmail=" + ($("#email-guest").val() !== undefined ? $("#email-guest").val() : "");
                } else {
                    location.href = "/action/user/netZcoreCloudPrinting/UserUploadAction" + ($("#send-release-code:checked").length == 1 ? "?guestEmail=" + ($("#email-guest").val() !== undefined ? $("#email-guest").val() : "") : "");
                }
            });

            $('#go-to-home').on('click touchstart', function () {
                $("#successDialog-app").modal('hide');

                $('#cloudPID').val("");

                var deviceID = $('#deviceIDParam').val();
                var siteCode = $('#siteCodeParam').val();
                var customerID = $('#customerIDParam').val();

                let parameters = "";
                if($('#isHoldForPayment').val() === "false") {

                    if ($("#allCustomers").val() === "") {
                        if (deviceID !== undefined && deviceID.length > 0 && deviceID.indexOf('http') === -1) {
                            parameters += "deviceID=" + encodeURIComponent(deviceID) + "&";
                        }
                        if (siteCode !== undefined && siteCode.length > 0 && siteCode.indexOf('http') === -1) {
                            parameters += "siteCode=" + encodeURIComponent(siteCode) + "&";
                        }
                        if (customerID !== undefined && customerID.length > 0 && customerID.indexOf('http') === -1) {
                            parameters += "customerID=" + encodeURIComponent(customerID) + "&";
                        }
                    }

                    // Redirect through logout action to handle SSO properly
                    location.href = "/action/user/netZcoreCloudPrinting/LogoutAction" + (parameters.length > 0 ? "?" + parameters : "");
                } else {
                    //location.href = "/action/user/netZcoreCloudPrinting/Home";
                    //location.href = "/action/user/netZcoreCloudPrinting/UserUploadAction";

                    // Debug logging
                    console.log("Upload success redirect logic:");
                    console.log("isSSO value:", $('#isSSO').val());
                    console.log("isGuest value:", $('#isGuest').val());
                    console.log("jsonObj.JobKey:", jsonObj.JobKey);
                    console.log("jsonObj:", jsonObj);

                    // Check for server-side redirect URL first (backup for SSO users)
                    if(jsonObj.redirectUrl !== undefined) {
                        console.log("Using server-side redirect URL:", jsonObj.redirectUrl);
                        location.href = jsonObj.redirectUrl;
                    } else if($('#isSSO').val() === "true") {
                        // SSO users go to UserPrintJobSelectionAction (which handles both regular and SSO users)
                        console.log("Redirecting SSO user to UserPrintJobSelectionAction");
                        location.href = "/action/user/UserPrintJobSelectionAction" + ($("#send-release-code:checked").length == 1 && $("#email-guest").val() !== undefined && $("#email-guest").val() !== "" ? "?guestEmail=" + $("#email-guest").val() : "");
                    } else  if($('#isGuest').val() === "true" && jsonObj.JobKey != undefined) {
                        console.log("Redirecting guest user to UserPrintJobSelectionAction with JobKey");
                        location.href = "/action/user/UserPrintJobSelectionAction?guestJobKey=" + jsonObj.JobKey + "&guestEmail=" + ($("#email-guest").val() !== undefined ? $("#email-guest").val() : "");
                    } else {
                        console.log("Redirecting regular user to UserPrintJobSelectionAction");
                        location.href = "/action/user/UserPrintJobSelectionAction" + ($("#send-release-code:checked").length == 1 ? "?guestEmail=" + ($("#email-guest").val() !== undefined ? $("#email-guest").val() : "") : "");
                    }
                }
            });

            let maxNameIteration = Math.ceil(fileName.length / 30);
            var nameWithSpaces = "";

            for(let i = 0; i < maxNameIteration; i ++) {
                nameWithSpaces += fileName.substring(30 * i, (30 * i) + 30) + " ";
            }

            if (nameWithSpaces.length > 50) {
                nameWithSpaces = nameWithSpaces.substring(0, 20) + "..." + nameWithSpaces.substring(nameWithSpaces.length - 25);
            }

            // Remove the static "File" label before #job-status (text node in h5)
            $('.file-has-been-processed').contents().filter(function(){ return this.nodeType === 3; }).remove();

            // Ensure exactly one trailing punctuation on the message
            let uploadMsg = (jsonObj.UploadMessage || '').trim();
            if (!/[.!?]$/.test(uploadMsg)) {
                uploadMsg += '.';
            }
            $('#job-status').html(nameWithSpaces + ' ' + uploadMsg);

            if($('#isGuest').val() === 'true' &&
                $('#showGuestAndPassCode').val() === 'true' &&
                $('#guest-passcode-option').val() === 'false') {
                $('#guest-no-username-with-passcode').hide();
                $('#guest-no-username').hide();
                $('#guest-with-username').hide();
                $('#guest-with-username-no-passcode').show();
            } else if ($('#isGuest').val() === 'true' &&
                (($('#showGuestAndPassCode').val() === 'true' &&
                    $('#guest-passcode-option').val() === 'true'))) {
                $('#guest-no-username-with-passcode').hide();
                $('#guest-no-username').hide();
                $('#guest-with-username-no-passcode').hide();
                $('#guest-with-username').show();
            } else if ($('#isGuest').val() === 'true' &&
                $('#showGuestAndPassCode').val() === 'false' &&
                $('#guest-passcode-option').val() === 'true') {
                $('#guest-no-username-with-passcode').show();
                $('#guest-with-username-no-passcode').hide();
                $('#guest-no-username').hide();
                $('#guest-with-username').hide();
            } else if ($('#isGuest').val() === 'true') {
                if($('#guest-passcode-option').val() === 'false' && $('#passcode').val() !== "") {
                    $('#reference-number').html($('#passcode').val());
                } else {
                    $('#reference-number').html(jsonObj.SubmitID);
                }
                $('#guest-with-username').hide();
                $('#guest-no-username-with-passcode').hide();
                $('#guest-with-username-no-passcode').hide();
                $('#guest-no-username').show();
            } else {
                $('#guest-with-username').hide();
                $('#guest-no-username').hide();
                $('#guest-no-username-with-passcode').hide();
                $('#guest-with-username-no-passcode').hide();
            }

            if(jsonObj.JobID != null) {
                $('#success-job-details').show();
                //$('#success-job-details').hide();
                $('#number-copies-response').html(jsonObj.Copies);
                $('#total-pages').html(jsonObj.TotalPages);
                $('#color-pages').html(jsonObj.ColorPages);
                $('#total-cost').html("$ " + jsonObj.TotalCost);
            } else {
                $('#find-one-nearest').hide();
                $('#success-job-details').hide();
            }

            /*let timeout = 2000;

            if(fileUpload !== undefined) {
                // The first 5MB will take 2 seconds to process
                // After 5BM, every MB will take an additional 125 milliseconds
                if (((((fileUpload.size / 1024) * 100) / 100) / 1024) > 5) {
                    timeout += (((((fileUpload.size / 1024) * 100) / 100) / 1024) - 4) * 125;
                }
            }

            setTimeout(function () {
                $('#successDialog').modal('show');
                $('#successDialog-app').modal('show');
            }, timeout);*/

            $('#successDialog').modal('show');
            $('#successDialog-app').modal('show');
            setTimeout(function() { $('#successDialog-app-title').focus() }, 500);
            //}

        } else {

            // Remove old handlers to prevent duplicates
            $('#failDialog').off('hidden.bs.modal');
            $('#fail-upload-another').off('click touchstart');
            $('#fail-go-home').off('click touchstart');

            // Handler for "Yes" button - upload another document
            $('#fail-upload-another').on('click touchstart', function () {
                // Ensure all modals are hidden before navigation
                $("#failDialog").modal('hide');
                $("#loading").modal('hide');
                $("#processing").modal('hide');
                $('#cloudPID').val("");

                if($('#isSSO').val() === "true") {
                    // SSO users go back to SSO upload page
                    location.href = "/action/secure/SSOUploadAction";
                } else if($('#isGuest').val() === "true") {
                    location.href = "/action/user/netZcoreCloudPrinting/UserUploadAction" + ($("#send-release-code:checked").length == 1 ? "?guestEmail=" + ($("#email-guest").val() !== undefined ? $("#email-guest").val() : "") : "");
                } else {
                    location.href = "/action/user/netZcoreCloudPrinting/UserUploadAction";
                }
            });

            // Handler for "No" button - go to home
            $('#fail-go-home').on('click touchstart', function () {
                // Ensure all modals are hidden before navigation
                $("#failDialog").modal('hide');
                $("#loading").modal('hide');
                $("#processing").modal('hide');
                $('#cloudPID').val("");

                var deviceID = $('#deviceIDParam').val();
                var siteCode = $('#siteCodeParam').val();
                var customerID = $('#customerIDParam').val();

                let parameters = "";
                if($('#isHoldForPayment').val() === "false") {
                    if ($("#allCustomers").val() === "") {
                        if (deviceID !== undefined && deviceID.length > 0 && deviceID.indexOf('http') === -1) {
                            parameters += "deviceID=" + encodeURIComponent(deviceID) + "&";
                        }
                        if (siteCode !== undefined && siteCode.length > 0 && siteCode.indexOf('http') === -1) {
                            parameters += "siteCode=" + encodeURIComponent(siteCode) + "&";
                        }
                        if (customerID !== undefined && customerID.length > 0 && customerID.indexOf('http') === -1) {
                            parameters += "customerID=" + encodeURIComponent(customerID) + "&";
                        }
                    }
                    // Redirect through logout action to handle SSO properly
                    location.href = "/action/user/netZcoreCloudPrinting/LogoutAction" + (parameters.length > 0 ? "?" + parameters : "");
                } else {
                    if($('#isSSO').val() === "true") {
                        location.href = "/action/secure/SSOLogoutAction";
                    } else {
                        location.href = "/action/user/netZcoreCloudPrinting/LogoutAction";
                    }
                }
            });

            $('#failDialog').on('hidden.bs.modal', function () {
                $('#cloudPID').val("");
                $("#loading").modal('hide');
                $("#processing").modal('hide');
            });

            $('#failDialog').modal('show');
            if(jsonObj.note !== undefined) {
                $('#fail-reason').html(jsonObj.note);
            }
            $("#guest-user-password").modal('hide');
            $(".error-message, .error-message-app").slideUp();
        }
    } catch(err) {

        $('#failDialog').on('hidden.bs.modal', function () {
            $("#loading").modal('hide');
            $("#processing").modal('hide');
        });

        $('#failDialog').modal('show');

        $("#guest-user-password").modal('hide');
        $(".error-message, .error-message-app").slideUp();
    }
};

// ============================================================================ WI 4051
// The three document-input methods — Browse (file), Drag-and-drop (file), and Enter a URL — are
// mutually exclusive. gpUploadMethod.current tracks which one is currently engaged ('file' | 'url'
// | null). Entering one method disables the *native* controls for the other (button/input
// `disabled`; the non-form drop zone div uses aria-disabled + tabindex="-1" instead, since native
// `disabled` doesn't apply to a <div>). Each transition is announced ONCE via the WI 3778 baseline
// announcer — never on every keystroke/event — per gpA11yBaselineAnnounce's usage convention.
function gpEnterFileMode() {
    if (gpUploadMethod.current === 'file') return;
    gpUploadMethod.current = 'file';
    $('#website-url').prop('disabled', true).addClass('gp-input-disabled');
    // Fix-cycle 1 (HIGH, WCAG 4.1.3): do NOT announce here. changeFile() always calls this
    // immediately before announceFileSelected(), and a11y.js's baseline announce() REPLACES the
    // live region text (textContent='' then a 30ms-delayed set) rather than queuing — two
    // gpA11yBaselineAnnounce() calls in the same tick silently drop the first. announceFileSelected()
    // now emits ONE combined utterance covering both facts (file selected + URL disabled).
}

function gpEnterUrlMode() {
    if (gpUploadMethod.current === 'url') return;
    gpUploadMethod.current = 'url';
    $('#select-files-button, #select-files-button-tap').prop('disabled', true).addClass('gp-input-disabled');
    $('#upload-container, #upload-container-app')
        .attr('aria-disabled', 'true')
        .attr('tabindex', '-1')
        .addClass('gp-input-disabled');
    // Fix-cycle 1 (HIGH): the visible Browse buttons/drop zone are disabled above, but the ACTUAL
    // <input type="file" id="file-upload"> is a separate, always-present opacity:0/z-index:9999
    // overlay (see the ADA-fix comment ~line 288) that still receives real mouse clicks and opens
    // the native picker even when the buttons under it are disabled. Neutralize it too: native
    // `disabled` (belt) so it can't open the picker at all, `pointer-events:none` via the shared
    // .gp-input-disabled rule (braces), and drop its z-index to 0 (the same toggle
    // UploadSection.jsp/SSOUploadSection.jsp already use around the email-confirm dialog) so it
    // can't be hit-tested on top of the disabled buttons either.
    $('#file-upload').prop('disabled', true).addClass('gp-input-disabled').css('z-index', '0');
    if (window.gpA11yBaselineAnnounce) {
        window.gpA11yBaselineAnnounce('File upload disabled. A URL has been entered. Clear the URL to upload a file instead.');
    }
}

// Re-enables both sides and clears the active method. Safe to call unconditionally: whichever side
// was never disabled is left untouched (prop/attr no-ops), and calling it again while already
// cleared is a no-op (nothing to announce when re-enabling — silence is correct here). MUST be
// called from every code path that clears fileUpload, clears #website-url, or otherwise resets the
// upload form/re-shows the upload step — see resetFileArea(), the post-upload-request reset, and
// the "upload another document" in-place reset below. Skipping it on any such path leaves the OTHER
// side permanently disabled with no way back (fix-cycle 1 BLOCKER).
function gpClearMethodIfEmpty() {
    if (gpUploadMethod.current === null) return;
    gpUploadMethod.current = null;
    $('#website-url').prop('disabled', false).removeClass('gp-input-disabled');
    $('#select-files-button, #select-files-button-tap').prop('disabled', false).removeClass('gp-input-disabled');
    $('#upload-container, #upload-container-app')
        .attr('aria-disabled', 'false')
        .attr('tabindex', '0')
        .removeClass('gp-input-disabled');
    $('#file-upload').prop('disabled', false).removeClass('gp-input-disabled').css('z-index', '9999');
}

// Bound to #website-url's 'input' event (see the $(document).ready block above). If the field has
// text and no file is currently selected, engage URL mode (disabling the file controls); if it's
// empty, clear whichever method was active. A file can't be selected while URL mode is active (the
// file controls are disabled), so the fileUpload check is a defensive no-op in normal operation.
function gpOnWebsiteUrlInput() {
    var url = $('#website-url').val().trim();
    if (url !== "" && fileUpload === undefined) {
        gpEnterUrlMode();
    } else if (url === "") {
        gpClearMethodIfEmpty();
    }
}

const resetFileArea = function() {
    // WI 4051: whenever the file selection is cleared/rejected, re-enable the URL field.
    gpClearMethodIfEmpty();
    let uploadField = $('#file-upload');
    if(uploadField.length > 0 && uploadField.val() !== "") {
        resetField(uploadField);

        fileUpload = undefined;
        $('#cloudPID').val('');
        $('#browse-file-input').val('');

        if(isMobile) {
            $('#upload-container-app').slideUp();
        } else {
            $('#upload-container-app .not-selected.desktop-only').css('display', 'block');
            $('#upload-container-app .selected').css('display', 'none');
        }

    }
};

let uploadButtonClicked = false;

const changeFile = function() {
    fileName = fileUpload.name;

    $('#website-url').val("");
    gpEnterFileMode();   // WI 4051: a file is now selected — disable + grey the URL field
    $(".error-message, .error-message-app").slideUp();

    $('#upload-container-app').css("background-color", "#8bc34a");
    $('#upload-container-app').animate({
        backgroundColor: "#eff2f4"
    }, 500);

    if(isMobile) {
        $('#upload-container-app').slideDown();
    }

    $('#upload-container-app .selected').show();
    $('#upload-container-app .not-selected').hide();

    if(uploadButtonClicked || isMobile) {
        $('#browse-file-input').val(fileName);
    } else {
        $('#browse-file-input').val("");
    }
    $('#upload-container .not-selected, #upload-container-app .not-selected').hide();
    $('#upload-container .selected, #upload-container-app .selected').show();

    $('#file-selected-name').text(fileName);
    $('#file-selected-size').text(Math.round((fileUpload.size / 1024) * 100) / 100);
    if(fileUpload.type == "image/png") {
        $('#file-type').removeClass();
        $('#file-type').addClass("file-type type-png");
    } else if(fileUpload.type == "image/jpeg") {
        $('#file-type').removeClass();
        $('#file-type').addClass("file-type type-jpeg");
    } else if(extension == "jpe") {
        $('#file-type').removeClass();
        $('#file-type').addClass("file-type type-jpe");
    } else if(extension == "jpg") {
        $('#file-type').removeClass();
        $('#file-type').addClass("file-type type-jpeg");
    } else if(extension.toLowerCase() == "jif") {
        $('#file-type').removeClass();
        $('#file-type').addClass("file-type type-jfi");
    } else if(extension.toLowerCase() == "jfif") {
        $('#file-type').removeClass();
        $('#file-type').addClass("file-type type-jfif");
    } else if(extension.toLowerCase() == "tiff") {
        $('#file-type').removeClass();
        $('#file-type').addClass("file-type type-tiff");
    } else if(extension.toLowerCase() == "webp") {
        $('#file-type').removeClass();
        $('#file-type').addClass("file-type type-webp");
    } else if(extension.toLowerCase() == "tif") {
        $('#file-type').removeClass();
        $('#file-type').addClass("file-type type-tif");
    } else if(extension.toLowerCase() == "heic") {
        $('#file-type').removeClass();
        $('#file-type').addClass("file-type type-heic");
    } else if(fileUpload.type == "image/gif") {
        $('#file-type').removeClass();
        $('#file-type').addClass("file-type type-gif");
    } else if(fileUpload.type == "text/plain") {
        $('#file-type').removeClass();
        $('#file-type').addClass("file-type type-txt");
    } else if(fileUpload.type == "application/pdf") {
        $('#file-type').removeClass();
        $('#file-type').addClass("file-type type-pdf");
    } else if(fileUpload.type == "image/bmp") {
        $('#file-type').removeClass();
        $('#file-type').addClass("file-type type-bmp");
    } else if(extension.toLowerCase() == "doc") {
        $('#file-type').removeClass();
        $('#file-type').addClass("file-type type-doc");
    } else if(extension.toLowerCase() == "docx") {
        $('#file-type').removeClass();
        $('#file-type').addClass("file-type type-docx");
    } else if(extension.toLowerCase() == "ppt") {
        $('#file-type').removeClass();
        $('#file-type').addClass("file-type type-ppt");
    } else if(extension.toLowerCase() == "pptx") {
        $('#file-type').removeClass();
        $('#file-type').addClass("file-type type-pptx");
    } else if(extension.toLowerCase() == "xls") {
        $('#file-type').removeClass();
        $('#file-type').addClass("file-type type-xls");
    } else if(extension.toLowerCase() == "xlsx") {
        $('#file-type').removeClass();
        $('#file-type').addClass("file-type type-xlsx");
    } else {
        $('#file-type').removeClass();
        $('#file-type').addClass("file-type type-file");
    }
}

// WI 3778 ENG-019 (v5): announce a successful file selection identically on every picker path — the
// Browse button / keyboard-triggered native picker (the #file-upload change handler) and the mouse
// drag-and-drop 'drop' handler. Both call this ONE function right after changeFile() so the two paths
// can never diverge again (the drop path previously called changeFile() with no confirmation at all).
function announceFileSelected() {
    if (window.gpA11yBaselineAnnounce) {
        // WI 4051 fix-cycle 1 (HIGH, WCAG 4.1.3): changeFile() calls gpEnterFileMode() immediately
        // before this — folded into ONE combined utterance rather than two separate
        // gpA11yBaselineAnnounce() calls, which would race a11y.js's REPLACE-based announce() (the
        // second call's 30ms-delayed textContent set overwrites/cancels the first) and silently
        // drop the "URL entry disabled" half. gpUploadMethod.current is 'file' by the time this
        // runs (gpEnterFileMode() already set it), so this fires exactly once per file selection.
        var msg = "Selected file: " + fileUpload.name;
        if (gpUploadMethod.current === 'file') {
            msg += ". URL entry disabled — remove the file to enter a URL instead.";
        }
        window.gpA11yBaselineAnnounce(msg);
    }
    var dz = document.getElementById('upload-container-app');
    if (dz && dz.getAttribute('aria-label')) {
        if (!dz.getAttribute('data-a11y-base-label')) dz.setAttribute('data-a11y-base-label', dz.getAttribute('aria-label'));
        dz.setAttribute('aria-label', "Selected file: " + fileUpload.name + ". " + dz.getAttribute('data-a11y-base-label'));
    }
}

function uploadGuest() {

    if ($('#showGuestAndPassCode').val() === 'true'
        && ($('#guest-passcode-option').val() === 'true' || $("#u-guest").val().startsWith($('#releaseIDPrefix').val()))
        && ($('#u-guest').val().length < 3 || $('#u-guest').val().length > 64)) {
        $(".error-message .username-required, .error-message-app .username-required").hide();
        $(".error-message .enter-valid-url, .error-message-app .enter-valid-url").hide();
        $(".error-message .select-file, .error-message-app .select-file").hide();
        $(".error-message .file-size, .error-message-app .file-size").hide();
        $(".error-message .file-type-error, .error-message-app .file-type-error").hide();
        $(".error-message .file-quantity, .error-message-app .file-quantity").hide();
        $(".error-message .password-length, .error-message-app .password-length").hide();
        $(".error-message .username-length, .error-message-app .username-length").show();
        $(".error-message .guest-email, .error-message-app .guest-email").hide();
        $(".error-message .excel-file, .error-message-app .excel-file").hide();
        $(".error-message .empty-file, .error-message-app .empty-file").hide();

        $("#loading").modal('hide');
        $('html, body').animate({
            scrollTop: $("#error-message-box").offset().top
        }, 1000);
        $(".error-message, .error-message-app").slideUp().slideDown();
    } else if($('#guest-passcode-option').val() === "true"
        && ($('#guest-passcode-option').val() === 'true' || $("#u-guest").val().startsWith($('#releaseIDPrefix').val()))
        && ($('#p-guest').val() === "" || ($('#p-guest').val().length > 0 && $('#p-guest').val().length < $("#minPasscode").val()))) {
        $(".error-message .username-required, .error-message-app .username-required").hide();
        $(".error-message .enter-valid-url, .error-message-app .enter-valid-url").hide();
        $(".error-message .select-file, .error-message-app .select-file").hide();
        $(".error-message .file-size, .error-message-app .file-size").hide();
        $(".error-message .file-type-error, .error-message-app .file-type-error").hide();
        $(".error-message .file-quantity, .error-message-app .file-quantity").hide();
        $(".error-message .password-length, .error-message-app .password-length").show();
        $(".error-message .username-length, .error-message-app .username-length").hide();
        $(".error-message .guest-email, .error-message-app .guest-email").hide();
        $(".error-message .excel-file, .error-message-app .excel-file").hide();
        $(".error-message .empty-file, .error-message-app .empty-file").hide();


        $("#loading").modal('hide');
        $('html, body').animate({
            scrollTop: $("#error-message-box").offset().top
        }, 1000);
        $(".error-message, .error-message-app").slideUp().slideDown();
    } else {
        // Only update username from guest field if this is not an SSO user
        // SSO users should keep their original username (email address) from the session
        if ($('#isSSO').val() !== 'true') {
            $('#username').val($('#u-guest').val());
        }
        $('#passcode').val($('#p-guest').val());
        if ($("#website-url").val() === "") {
            uploadFile(false);
        } else {
            validateURL(false);
        }
    }
}

const validateURL = function (isPreUpload) {
    let urlField = $("#website-url").val();

    if (!(urlField.substring(0, 4) === "http")) {
        if (urlField.indexOf("www.") > -1 || urlField.indexOf("WWW.") > -1) {
            urlField = "https://" + urlField;
        } else {
            urlField = "https://www." + urlField;
        }
    }

    if (!isUrlValid($("#website-url").val())
        || ($("#isSendGuestCode").val() === "true" && !isEmailValid($("#email-guest").val()) && $("#send-release-code:checked").length == 1)) {
        $(".error-message .username-required, .error-message-app .username-required").hide();
        $(".error-message .enter-valid-url, .error-message-app .enter-valid-url").hide();
        $(".error-message .select-file, .error-message-app .select-file").hide();
        $(".error-message .file-size, .error-message-app .file-size").hide();
        $(".error-message .file-type-error, .error-message-app .file-type-error").hide();
        $(".error-message .file-quantity, .error-message-app .file-quantity").hide();
        $(".error-message .password-length, .error-message-app .password-length").hide();
        $(".error-message .username-length, .error-message-app .username-length").hide();
        $(".error-message .guest-email, .error-message-app .guest-email").hide();
        $(".error-message .excel-file, .error-message-app .excel-file").hide();
        $(".error-message .empty-file, .error-message-app .empty-file").hide();

        if (!isUrlValid($("#website-url").val())) {
            $(".error-message .enter-valid-url, .error-message-app .enter-valid-url").show();
        }

        if($("#isSendGuestCode").val() === "true" && !isEmailValid($("#email-guest").val()) && $("#send-release-code:checked").length == 1) {
            $(".error-message .guest-email, .error-message-app .guest-email").show();
        }

        $("#loading").modal('hide');
        $("#processing").modal('hide');
        $('html, body').animate({
            scrollTop: $("#error-message-box").offset().top
        }, 1000);
        $(".error-message, .error-message-app").slideUp().slideDown();
    } else {
        $(".error-message .enter-valid-url, .error-message-app .enter-valid-url").hide();
        $("#loading").modal('show');

        $.ajax({
            url: urlField,
            type: "GET",
            crossDomain: true,
            dataType: 'jsonp',
            data: {},
            complete: function (e, xhr, statusText) {
                //if (e.status === 200) {
                uploadFile(isPreUpload);
                /*} else {
                    $(".error-message .username-required, .error-message-app .username-required").hide();
                    $(".error-message .enter-valid-url, .error-message-app .enter-valid-url").show();
                    $(".error-message .select-file, .error-message-app .select-file").hide();
                    $(".error-message .file-size, .error-message-app .file-size").hide();
                    $(".error-message .file-type-error, .error-message-app .file-type-error").hide();
                    $(".error-message .file-quantity, .error-message-app .file-quantity").hide();
                    $(".error-message .password-length, .error-message-app .password-length").hide();
                    $(".error-message .username-length, .error-message-app .username-length").hide();
                    $(".error-message .empty-file, .error-message-app .empty-file").hide();

                    $(".error-message, .error-message-app").slideUp();
                    $(".error-message, .error-message-app").slideDown();
                }*/
                $("#loading").modal('hide');
                $("#processing").modal('hide');
            }
        });
    }
};

var mapOpened;
var map;
function initMap() {
    let latitude = $("#location-latitude").val();
    let longitude = $("#location-longitude").val();

    if(latitude !== undefined && latitude !== "" && longitude !== undefined && longitude !== "") {
        map = new google.maps.Map(document.getElementById('map-location'), {
            center: {lat: parseFloat(latitude), lng: parseFloat(longitude)},
            zoom: 9
        });
    }
}

let allMarkers = [];
function drawLocationList() {

    $.each(printLocations, function (index, item) {
        let row = document.createElement("div");
        row.setAttribute("id", "location-list-item-" + index);
        row.setAttribute("class", "location-list-item");
        row.setAttribute("onclick", "selectLocation(" + index + ", false)");

        let locationDescription = document.createElement("span");
        locationDescription.setAttribute("class", "label-location-list");
        locationDescription.append("Location");
        let locationContent = document.createElement("span");
        locationContent.setAttribute("class", "description-location-list");
        locationContent.append(item.siteName);

        let customerDescription = document.createElement("span");
        customerDescription.setAttribute("class", "label-location-list");
        customerDescription.append("Customer");
        let customerContent = document.createElement("span");
        customerContent.setAttribute("class", "description-location-list");
        customerContent.append(item.customerName);

        let addressDescription = document.createElement("span");
        addressDescription.setAttribute("class", "label-location-list location-list-address-label");
        addressDescription.append("Address");

        let addressDirection = document.createElement("div");
        addressDirection.setAttribute("class", "location-list-direction");
        addressDirection.setAttribute("title", "Get directions");
        addressDirection.setAttribute("onclick", "window.open('https://www.google.com/maps/dir/?api=1&origin="
            + $("#location-latitude").val() + "," + $("#location-longitude").val()
            + "&destination="
            + item.latitude + "," + item.longitude + "')");
        addressDirection.append("Get directions");
        addressDescription.append(addressDirection);

        let addressContent = document.createElement("span");
        addressContent.setAttribute("class", "description-location-list location-list-address-description");
        let address = ((item.addressLineOne !== undefined && item.addressLineOne) !== "" ? item.addressLineOne + ", " : "")
            + ((item.addressLineTwo !== undefined && item.addressLineTwo) !== "" ? item.addressLineTwo + ", " : "")
            + ((item.city !== undefined && item.city !== "") ? item.city + ", " : "")
            + ((item.state !== undefined && item.state !== "") ? item.state + ", " : "")
            + ((item.country !== undefined && item.country !== "") ? item.country + ", " : "")
            + ((item.postalCode !== undefined && item.postalCode !== "") ? item.postalCode : "");
        if(address.substring(address.length - 2, address.length) === ", ") {
            address = address.substring(0, address.length - 2);
        }
        addressContent.append(address);

        let distanceDescription = document.createElement("span");
        distanceDescription.setAttribute("class", "label-location-list");
        distanceDescription.append("Distance");
        let distanceContent = document.createElement("span");
        distanceContent.setAttribute("class", "description-location-list");
        let distanceFormatted = (Math.round((parseFloat(item.distance) / 1000) * 100) / 100).toFixed(2);
        distanceContent.append(distanceFormatted + " km");

        row.append(locationDescription);
        row.append(locationContent);
        row.append(customerDescription);
        row.append(customerContent);
        row.append(addressDescription);
        row.append(addressContent);
        row.append(distanceDescription);
        row.append(distanceContent);

        $("#location-list").append(row);

        let marker = new google.maps.Marker({
            position: new google.maps.LatLng(item.latitude, item.longitude),
            map: map,
            title: item.siteName
        });
        allMarkers.push(marker);

        google.maps.event.addListener(marker, 'click', function() {
            map.setZoom(9);
            setTimeout(function () {
                map.setZoom(12);
            }, 500);
            map.setCenter(marker.getPosition());

            if(isMobile) {
                $("#location-list").animate({scrollTop: $("#location-list-item-" + index).offset().top
                        + $("#location-list").scrollTop()
                        - $("#map-location").height() - 60}, 'slow');
            } else {
                $("#location-list").animate({scrollTop:($("#location-list-item-" + index).offset().top
                        + $("#location-list").scrollTop())
                        - $("#location-list-item-" + index).outerHeight() + 47}, 'slow');
            }

            selectLocation(index, true);
        });
    });
}

let previousSelectedItem = undefined;
function selectLocation(index, fromMap) {
    $("#device-id-select").prop('selectedIndex', index);

    if(previousSelectedItem !== undefined) {
        $(previousSelectedItem).css("background-color", "#FFFFFF");
    }
    previousSelectedItem = "#location-list-item-" + index;
    $(previousSelectedItem).css("background-color", "#c7def3");

    if(!fromMap) {
        let marker = allMarkers[index];
        google.maps.event.trigger(marker, 'click');
    }
}

function isUrlValid(url) {
    var validUrl = /^((https?|s?ftp):\/\/|)(((([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(%[\da-f]{2})|[!\$&'\(\)\*\+,;=]|:)*@)?(((\d|[1-9]\d|1\d\d|2[0-4]\d|25[0-5])\.(\d|[1-9]\d|1\d\d|2[0-4]\d|25[0-5])\.(\d|[1-9]\d|1\d\d|2[0-4]\d|25[0-5])\.(\d|[1-9]\d|1\d\d|2[0-4]\d|25[0-5]))|((([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.)+(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.?)(:\d*)?)(\/((([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(%[\da-f]{2})|[!\$&'\(\)\*\+,;=]|:|@)+(\/(([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(%[\da-f]{2})|[!\$&'\(\)\*\+,;=]|:|@)*)*)?)?(\?((([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(%[\da-f]{2})|[!\$&'\(\)\*\+,;=]|:|@)|[\uE000-\uF8FF]|\/|\?)*)?(#((([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(%[\da-f]{2})|[!\$&'\(\)\*\+,;=]|:|@)|\/|\?)*)?$/i.test(url);
    //return /^((https?|s?ftp):\/\/|)(((([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(%[\da-f]{2})|[!\$&'\(\)\*\+,;=]|:)*@)?(((\d|[1-9]\d|1\d\d|2[0-4]\d|25[0-5])\.(\d|[1-9]\d|1\d\d|2[0-4]\d|25[0-5])\.(\d|[1-9]\d|1\d\d|2[0-4]\d|25[0-5])\.(\d|[1-9]\d|1\d\d|2[0-4]\d|25[0-5]))|((([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.)+(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.?)(:\d*)?)(\/((([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(%[\da-f]{2})|[!\$&'\(\)\*\+,;=]|:|@)+(\/(([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(%[\da-f]{2})|[!\$&'\(\)\*\+,;=]|:|@)*)*)?)?(\?((([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(%[\da-f]{2})|[!\$&'\(\)\*\+,;=]|:|@)|[\uE000-\uF8FF]|\/|\?)*)?(#((([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(%[\da-f]{2})|[!\$&'\(\)\*\+,;=]|:|@)|\/|\?)*)?$/i.test(url);

    return (validUrl && (url.length < 250));
}

function isEmailValid(email) {
    return /^[\w]([\.\-\w])+[\w]+@([\w\-]+\.)+[A-Z]{2,6}$/i.test(email);
}

function resetField(e) {
    e.wrap('<form>').closest('form').get(0).reset();
    e.unwrap();
}

function expandHiddenInfo(jobId) {
    if($("#icon-more-info-" + jobId).hasClass("icon-more-info")) {
        $("#icon-more-info-" + jobId).removeClass("icon-more-info").addClass("icon-less-info");
    } else {
        $("#icon-more-info-" + jobId).removeClass("icon-less-info").addClass("icon-more-info");
    }
    $("#hidden-info-" + jobId).toggle();
    $("#hidden-info-" + jobId + " td table").toggle();
}

function getPrintJobs() {
    var data = new FormData();
    data.append("PrintName", $("#username").val().toLowerCase());

    currentScrollPosition = $("body").scrollTop();

    $("#loading-icon").fadeIn();

    $.ajax({
        type: 'POST',
        enctype: 'multipart/form-data',
        url: '/netzcore/cloudprinting/uploadfile/list',
        processData: false,
        contentType: false,
        cache: false,
        timeout: 60000,
        data: data,
        success: function (response) {
            $("#table-content").empty();

            if (response.success == true) {

                if (response.PrintJobs.length > 0) {
                    $("#no-documents-available").hide();

                    response.PrintJobs.forEach(function (printJob) {
                        let row = document.createElement("tr");

                        let documentNameTitleWidth = $("#document-name-title").width();
                        let documentNameMaxChar = (documentNameTitleWidth * 56) / 242;

                        let docNameFull = printJob.DocumentTitle;
                        let docName = (docNameFull.length >= documentNameMaxChar ? docNameFull.substring(0, (documentNameMaxChar / 2 - 3)) + "..." + docNameFull.substring(docNameFull.length - (documentNameMaxChar / 2), docNameFull.length) : docNameFull);
                        if(docName.length >= documentNameMaxChar / 2) {
                            docName = docName.substring(0, (documentNameMaxChar / 2)) + " " + docName.substring((documentNameMaxChar / 2), docName.length);
                        }
                        let documentNameCol = document.createElement("td");
                        documentNameCol.setAttribute("class", "document-name");
                        documentNameCol.innerHTML += docName;
                        let totalPagesCol = document.createElement("td");
                        totalPagesCol.setAttribute("class", "total-pages");
                        totalPagesCol.innerHTML += printJob.CloudPrintStatus != "Ready" ? "-" : printJob.TotalPages;
                        let colorPagesCol = document.createElement("td");
                        colorPagesCol.setAttribute("class", "color-pages");
                        colorPagesCol.innerHTML += printJob.CloudPrintStatus != "Ready" ? "-" : printJob.ColorPages;
                        let copiesCol = document.createElement("td");
                        copiesCol.setAttribute("class", "copies");
                        copiesCol.innerHTML += printJob.CloudPrintStatus != "Ready" ? "-" : printJob.Copies;
                        let priceCol = document.createElement("td");
                        priceCol.setAttribute("class", "price");

                        if(printJob.CloudPrintStatus != "Ready") {
                            let statusMsgDiv = document.createElement("div");

                            if (printJob.CloudPrintStatus.toLowerCase().indexOf("exception") > -1) {
                                statusMsgDiv.setAttribute("class", "file-status-exception");
                            } else {
                                statusMsgDiv.setAttribute("class", "file-status-processing");
                            }
                            statusMsgDiv.innerHTML += printJob.CloudPrintStatus;
                            priceCol.append(statusMsgDiv);
                        } else {
                            priceCol.innerHTML += "$ " + printJob.TotalCost;
                        }

                        let dateCol = document.createElement("td");
                        dateCol.setAttribute("class", "date");
                        let submitDateSplit = printJob.SubmitDate.split(":");
                        dateCol.innerHTML += submitDateSplit[0] + ":" + submitDateSplit[1];

                        row.innerHTML += documentNameCol.outerHTML;
                        row.innerHTML += totalPagesCol.outerHTML;
                        row.innerHTML += colorPagesCol.outerHTML;
                        row.innerHTML += copiesCol.outerHTML;
                        row.innerHTML += copiesCol.outerHTML;
                        row.innerHTML += priceCol.outerHTML;
                        row.innerHTML += dateCol.outerHTML;

                        $("#table-content").append(row);

                        let rowMoreInfo = document.createElement("tr");

                        let moreInfoCol = document.createElement("td");
                        moreInfoCol.setAttribute("class", "more-info");
                        moreInfoCol.setAttribute("colspan", "3");
                        moreInfoCol.setAttribute("onclick", "expandHiddenInfo(\"" + ((printJob.JobID == undefined) ? "CPID" + printJob.CloudPID : printJob.JobID) + "\")");
                        let moreInfoColSpan = document.createElement("span");
                        moreInfoColSpan.setAttribute("class", "icon-more-info");
                        moreInfoColSpan.setAttribute("id", "icon-more-info-" + ((printJob.JobID == undefined) ? "CPID" + printJob.CloudPID : printJob.JobID));
                        moreInfoColSpan.setAttribute("title", "Details");
                        moreInfoCol.innerHTML += moreInfoColSpan.outerHTML;

                        rowMoreInfo.innerHTML += moreInfoCol.outerHTML;
                        $("#table-content").append(rowMoreInfo);

                        let rowHidden = document.createElement("tr");
                        rowHidden.setAttribute("id", "hidden-info-" + ((printJob.JobID == undefined) ? "CPID" + printJob.CloudPID : printJob.JobID));
                        rowHidden.setAttribute("class", "hidden-info");
                        let rowHiddenTd = document.createElement("td");
                        rowHiddenTd.setAttribute("colspan", "4");
                        let rowHiddenTdTable = document.createElement("table");
                        rowHiddenTdTable.setAttribute("class", "table");
                        let rowHiddenTdTableTbody = document.createElement("tbody");
                        let rowHiddenTdTableTbodyTr = document.createElement("tr");

                        let rowHiddenTdTableTbodyTrTd1 = document.createElement("td");
                        rowHiddenTdTableTbodyTrTd1.setAttribute("class", "total-pages-hidden");
                        let rowHiddenTdTableTbodyTrTd1B = document.createElement("b");
                        rowHiddenTdTableTbodyTrTd1B.innerHTML += "Total Pages: ";
                        rowHiddenTdTableTbodyTrTd1.innerHTML += rowHiddenTdTableTbodyTrTd1B.outerHTML;
                        rowHiddenTdTableTbodyTrTd1.innerHTML += printJob.CloudPrintStatus != "Ready" ? "-" : printJob.TotalPages;

                        let rowHiddenTdTableTbodyTrTd2 = document.createElement("td");
                        rowHiddenTdTableTbodyTrTd2.setAttribute("class", "color-pages-hidden");
                        let rowHiddenTdTableTbodyTrTd2B = document.createElement("b");
                        rowHiddenTdTableTbodyTrTd2B.innerHTML += "Color Pages: ";
                        rowHiddenTdTableTbodyTrTd2.innerHTML += rowHiddenTdTableTbodyTrTd2B.outerHTML;
                        rowHiddenTdTableTbodyTrTd2.innerHTML += printJob.CloudPrintStatus != "Ready" ? "-" : printJob.ColorPages;

                        let rowHiddenTdTableTbodyTrTd3 = document.createElement("td");
                        rowHiddenTdTableTbodyTrTd3.setAttribute("class", "copies-hidden");
                        let rowHiddenTdTableTbodyTrTd3B = document.createElement("b");
                        rowHiddenTdTableTbodyTrTd3B.innerHTML += "Copies: ";
                        rowHiddenTdTableTbodyTrTd3.innerHTML += rowHiddenTdTableTbodyTrTd3B.outerHTML;
                        rowHiddenTdTableTbodyTrTd3.innerHTML += printJob.CloudPrintStatus != "Ready" ? "-" : printJob.Copies;

                        rowHiddenTdTableTbodyTr.innerHTML +=  rowHiddenTdTableTbodyTrTd1.outerHTML;
                        rowHiddenTdTableTbodyTr.innerHTML +=  rowHiddenTdTableTbodyTrTd2.outerHTML;
                        rowHiddenTdTableTbodyTr.innerHTML +=  rowHiddenTdTableTbodyTrTd3.outerHTML;

                        rowHiddenTdTableTbody.innerHTML += rowHiddenTdTableTbodyTr.outerHTML;

                        rowHiddenTdTable.innerHTML += rowHiddenTdTableTbody.outerHTML;

                        rowHiddenTd.innerHTML += rowHiddenTdTable.outerHTML;
                        rowHidden.innerHTML += rowHiddenTd.outerHTML;
                        $("#table-content").append(rowHidden);
                    });

                    $("body").scrollTop(currentScrollPosition);
                } else {
                    $("#no-documents-available").show();
                }
            } else {
                $("#no-documents-available").show();
            }

            $("#responses").text(response.PrintJobs);

            $("#loading-icon").fadeOut();

            setTimeout(function () {
                getPrintJobs();
            }, 5000);
        },
        error: function (e) {
            $("#loading-icon").fadeOut();
            $("#table-content").empty();
            $("#no-documents-available").show();
            console.log("ERROR : ", e);

            setTimeout(function () {
                getPrintJobs();
            }, 5000);
        }
    });
}

function getLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(showPositionSuccess, showPositionError, showPositionOptions);
    } else {
        showPositionError(false)
    }
}

var postLocationLatitude = "";
var postLocationLongitude = "";

function getPostLocation() {
    postLocationLatitude = $("#site-location-latitude").val();
    postLocationLongitude = $("#site-location-longitude").val();

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(postLocationPositionSuccess, postLocationPositionError, showPositionOptions);
    }
}

var showPositionOptions = {
    enableHighAccuracy: true,
    timeout: 10000,
    maximumAge: 0
};

function showPositionSuccess(position) {
    $("#location-longitude").val(position.coords.longitude);
    $("#location-latitude").val(position.coords.latitude);
    getPrintLocations();
}

function showPositionError(error) {
    $("#location-longitude").val("");
    $("#location-latitude").val("");
    getPrintLocations();
}

function postLocationPositionSuccess(position) {
    $("#location-longitude").val(position.coords.longitude);
    $("#location-latitude").val(position.coords.latitude);

    window.open("https://www.google.com/maps/dir/?api=1&origin=" + position.coords.latitude + "," + position.coords.longitude
        + "&destination=" + postLocationLatitude + "," + postLocationLongitude, "_blank");
}

function postLocationPositionError(error) {
    window.open("https://www.google.com/maps/dir/?api=1&origin="
        + "&destination=" + postLocationLatitude + "," + postLocationLongitude, "_blank");
}

let printLocations = [];
let getPrintLocationsInProgress = false;
let getPrintLocationsTimeout = null;
let getPrintLocationsRetryCount = 0;

function getPrintLocations() {
    // Prevent multiple simultaneous requests
    if (getPrintLocationsInProgress) {
        console.log("getPrintLocations already in progress, skipping duplicate request");
        return;
    }

    // Prevent infinite recursion
    if (getPrintLocationsRetryCount > 1) {
        console.log("getPrintLocations: Maximum retry count exceeded, stopping to prevent infinite loop");
        $("#loading-icon-location").hide();
        return;
    }

    getPrintLocationsInProgress = true;
    getPrintLocationsRetryCount++;

    // Show loading icon when starting the request
    $("#loading-icon-location").show();

    // Safety timeout: force reset flag after 65 seconds (slightly longer than AJAX timeout)
    if (getPrintLocationsTimeout) {
        clearTimeout(getPrintLocationsTimeout);
    }
    getPrintLocationsTimeout = setTimeout(function() {
        console.warn("getPrintLocations: Safety timeout triggered, forcing flag reset");
        getPrintLocationsInProgress = false;
    }, 65000);

    var data = new FormData();
    data.append("longitude", $("#location-longitude").val());
    data.append("latitude", $("#location-latitude").val());
    data.append("elevation", $("#location-elevation").val());
    data.append("count", $("#location-count").val());
    data.append("language",$("#language").val());

    var printerURL = "";

    if($("#customerIDParam").val() !== "") {
        printerURL = '/netzcore/location/service/printerByCustomer';
        data.append("customerID", $("#customerIDParam").val());
    } else if($("#siteCodeParam").val() !== "") {
        printerURL = '/netzcore/location/service/printerBySite';
        data.append("siteCode", $("#siteCodeParam").val());
    } else  {
        printerURL = '/netzcore/location/service/printer';
    }

    $.ajax({
        type: 'POST',
        enctype: 'multipart/form-data',
        url: printerURL,
        processData: false,
        contentType: false,
        cache: false,
        timeout: 60000,
        data: data,
        success: function (response) {
            console.log("getPrintLocations: Success response received");
            $("#site-select").empty();
            $("#device-id-select").empty();
            printLocations = [];
            let siteCodeList = [];
            let singleSiteCodeName = "";

            let option = '';

            let siteCodeParam = $("#siteCodeParam").val();
            let customerIDParam = $("#customerIDParam").val();
            let deviceIDParam = $("#deviceIDParam").val();

            if (customerIDParam.length > 0 && siteCodeParam.length > 0) {
                $(".box-login-sides-wrap").css("display", "none");
            }

            if (response.authorized === true) {
                let siteToSelect = "";
                $.each(response.printers, function (index, item) {

                    if ((siteCodeParam.length !== 0 && siteCodeParam === item.siteCode)
                        || (customerIDParam.length !== 0 && customerIDParam === item.customerCode)
                        || (siteCodeParam.length === 0 && customerIDParam.length === 0)) {
                        let printer = {
                            "deviceID": item.deviceID,
                            "printerName": item.printerName,
                            "siteCode": item.siteCode,
                            "siteName": item.siteName,
                            "customerName": item.customerName,
                            "latitude": item.latitude,
                            "longitude": item.longitude,
                            "elevation": item.elevation,
                            "distance": item.distance,
                            "serverURL": item.serverURL,
                            "addressLineOne": item.addressLineOne,
                            "addressLineTwo": item.addressLineTwo,
                            "city": item.city,
                            "state": item.state,
                            "country": item.country,
                            "postalCode": item.postalCode,
                            "instruction": item.instruction,
                            "message": item.message,
                            "siteKey": item.siteKey
                        };

                        printLocations.push(printer);

                        // Add printers to dropdown if:
                        // 1. No customerID (global view), OR
                        // 2. customerID is set AND deviceID is set (direct device link), OR
                        // 3. customerID is set but we'll add them later when counting sites
                        if (customerIDParam === "" || (customerIDParam !== "" && deviceIDParam !== "")) {
                            if (siteCodeParam === "") {
                                option = '<option value="' + printer.deviceID + '">' + printer.printerName + " @ " + printer.siteName + '</option>';
                            } else {
                                option = '<option value="' + printer.deviceID + '">' + printer.printerName + '</option>';
                            }

                            $('#device-id-select').append(option);

                            if ($("#siteCodeParam").val() === item.siteCode) {
                                siteToSelect = item.siteCode;
                            }

                            // If deviceID is specified and matches this device, remember its site
                            if (deviceIDParam.length > 0 && deviceIDParam === item.deviceID) {
                                siteToSelect = item.siteCode;
                            }
                        }
                    }

                    if (customerIDParam.length > 0
                        && customerIDParam === item.customerCode
                        && !(siteCodeList.indexOf(item.siteCode) > -1)) {
                        siteCodeList.push(item.siteCode);

                        singleSiteCodeName = item.siteName;

                        option = '<option value="' + item.siteCode + '">' + item.siteName + '</option>';

                        $('#site-select').append(option);
                    }
                });

                // Hide customer info for all scenarios (as per user request)
                $("#customer-id-param-desc").css("display", "none");

                // Scenario 1: Single printer - hide customer/site info
                // Scenario 2: Multiple printers, one site - hide site selection, hide customer/site info
                // Scenario 3: Multiple sites - show site selection, filter printers by site, hide customer info

                if (printLocations.length === 1) {
                    // Scenario 1: Single printer - hide customer/site info completely
                    $("#customer-site-selection-wrapper").css("display", "none");
                    $("#input-label-login-site-select").css("display", "none");
                    $("#site-select").css("display", "none");
                    $("#site-select-desc").css("display", "none");
                    $(".selectdiv#siteSelectDiv .after").css("display", "none");
                } else if (siteCodeList.length === 1 || (customerIDParam.length === 0 && siteCodeParam.length === 0)) {
                    // Scenario 2: Multiple printers, one site (or no customer/site filter) - hide site selection
                    $("#customer-site-selection-wrapper").css("display", "none");
                    $("#input-label-login-site-select").css("display", "none");
                    $("#site-select").css("display", "none");
                    $("#site-select-desc").css("display", "none");
                    $(".selectdiv#siteSelectDiv .after").css("display", "none");

                    // If customerID is set and there's only 1 site, populate the printer dropdown
                    if (customerIDParam.length > 0 && siteCodeList.length === 1) {
                        $("#device-id-select").empty();
                        $.each(printLocations, function(index, printer) {
                            let option = '<option value="' + printer.deviceID + '">' + printer.printerName + '</option>';
                            $('#device-id-select').append(option);
                        });
                    }
                } else if (siteCodeList.length > 1) {
                    // Scenario 3: Multiple sites - show site selection, hide customer info
                    $("#customer-site-selection-wrapper").css("display", "block");
                    $("#customer-id-param-desc").css("display", "none");
                    $("#input-label-login-site-select").css("display", "block");
                    $("#site-select").css("display", "block");
                    $("#site-select-desc").css("display", "none");
                    $(".selectdiv#siteSelectDiv .after").css("display", "block");
                } else {
                    // Default: hide site selection if only one site
                    $("#customer-site-selection-wrapper").css("display", "none");
                    $("#input-label-login-site-select").css("display", "none");
                    $("#site-select").css("display", "none");
                    $("#site-select-desc").css("display", "none");
                    $(".selectdiv#siteSelectDiv .after").css("display", "none");
                }

                if (siteCodeParam.length !== 0 && $('#device-id-select option').length === 0) {
                    $('#noDeviceForSite').modal('show');
                    $('#username').attr('disabled', true);
                    $('#password').attr('disabled', true);
                    $('#login-user').attr('disabled', true);
                    $('#login-guest').attr('disabled', true);
                } else if (customerIDParam.length !== 0 && $('#site-select option').length === 0) {
                    $('#noSiteForCustomer').modal('show');
                    $('#username').attr('disabled', true);
                    $('#password').attr('disabled', true);
                    $('#login-user').attr('disabled', true);
                    $('#login-guest').attr('disabled', true);
                }

                if (customerIDParam.length > 0 && siteCodeList.length > 1) {
                    if (siteToSelect !== "") {
                        $('#site-select').val(siteToSelect).trigger('change');
                    } else {
                        $('#site-select').trigger('change');
                    }
                    // Skip device selection below - updateDeviceSelect will handle it
                    $("#loading-icon-location").css("display", "none");
                    return;
                }
            }

            // if the service returns only one device, take the user to the specific device login

            $("#loading-icon-location").css("display", "none");

            if (($('#deviceIDParam').val() !== "" && $("#isCloudPrinting").val() !== "false")
                || (printLocations.length === 1)) {

                if(printLocations.length === 1) {
                    $("#input-label-login-select").css("display", "none");
                    $("#input-label-login-select-name").css("display", "block");

                    $("#device-id-select").css("display", "none");
                    $(".selectdiv#printerSelectDiv .after").css("display", "none");
                    $(".selectdiv#printerSelectDiv #device-id-param-desc").css("display", "block");
                    $("#device-id-select").val(printLocations[0].deviceID).trigger('change');
                    $("#device-id-param-desc").css("display", "block");
                    $("#device-id-param-desc").text($("#device-id-select option:selected").text());
                } else if ($("#device-id-select option[value='" + $('#deviceIDParam').val() + "']").length !== 0) {
                    $("#device-id-select").val($('#deviceIDParam').val()).trigger('change');
                    $("#device-id-param-desc").text($("#device-id-select option:selected").text());
                } else {
                    // Device ID was specified but not found in the dropdown
                    // Clear it and reload, but ONLY if we haven't already tried this
                    console.log("getPrintLocations: Device ID not found in dropdown, clearing and retrying");
                    $("#device-id-select").css("display", "block");
                    $("#device-id-param-desc").css("display", "none");

                    // Only retry if this is the first attempt (retry count is 1)
                    // This prevents infinite loops when the device truly doesn't exist
                    if (getPrintLocationsRetryCount <= 1) {
                        $('#deviceIDParam').val("");
                        // Reset flag before recursive call to allow it to proceed
                        console.log("getPrintLocations: Resetting flag before recursive call");
                        getPrintLocationsInProgress = false;
                        if (getPrintLocationsTimeout) {
                            clearTimeout(getPrintLocationsTimeout);
                            getPrintLocationsTimeout = null;
                        }
                        getPrintLocations();
                    } else {
                        console.log("getPrintLocations: Skipping retry to prevent infinite loop");
                        $("#loading-icon-location").hide();
                    }
                    //$("#sitecode-select").val($("#sitecode-select option:first").val()).trigger('change');
                }
            } else {
                $("#device-id-select").val($("#device-id-select option:first").val()).trigger('change');
            }

            if (mapOpened) {
                //initMap();
                drawLocationList();
                $(".map-pop-up-loading").css("display", "none");
                $("#map-location").fadeIn();
                $("#location-list").fadeIn();
            }
        },
        error: function (e) {
            console.log("getPrintLocations: Error occurred", e);
            $("#loading-icon-location").css("display", "none");
        },
        complete: function() {
            // CRITICAL: Always reset the in-progress flag, regardless of success or error
            console.log("getPrintLocations: Request complete, resetting flag");
            getPrintLocationsInProgress = false;

            // Clear the safety timeout
            if (getPrintLocationsTimeout) {
                clearTimeout(getPrintLocationsTimeout);
                getPrintLocationsTimeout = null;
            }

            // DO NOT reset retry count here - it needs to persist across multiple calls
            // to prevent infinite loops from event handlers
        }
    });
}

// Global variables for SSO site-based printer filtering
var ssoSiteMap = {};
var ssoTotalDeviceCount = 0;
var ssoDeviceIDParam = "";

function populateLocationFromDeviceParams(deviceParams) {
    // Clear existing options
    $("#site-select").empty();
    $("#device-id-select").empty();

    ssoSiteMap = {};
    ssoDeviceIDParam = $("#deviceIDParam").val();
    ssoTotalDeviceCount = 0;

    // Build site map and device list
    $.each(deviceParams, function (index, item) {
        if (!ssoSiteMap[item.siteKey]) {
            ssoSiteMap[item.siteKey] = {
                siteKey: item.siteKey,
                siteName: item.siteName,
                customer: item.customer,
                printingDesc: item.printingDesc,
                instruction: item.instruction,
                message: item.message,
                printerSelectPrompt: item.printerSelectPrompt,
                siteSelectPrompt: item.siteSelectPrompt,
                devices: []
            };
        }
        ssoSiteMap[item.siteKey].devices.push(item);
        ssoTotalDeviceCount++;
    });

    var siteKeys = Object.keys(ssoSiteMap);

    // Populate site-select
    $.each(siteKeys, function (idx, key) {
        var site = ssoSiteMap[key];
        var option = '<option value="' + site.siteKey + '">' + site.siteName + '</option>';
        $('#site-select').append(option);
    });

    // Scenario 1: Single printer - hide customer/site info, just show the printer
    // Scenario 2: Multiple printers, one site - hide site selection, hide customer/site info
    // Scenario 3: Multiple sites - show site selection (first site selected by default), filter printers by site, hide customer info

    // Hide customer info for all scenarios (as per user request)
    $("#customer-id-param-desc").css("display", "none");

    if (siteKeys.length === 1) {
        // Scenario 1 or 2: Single site - hide customer/site selection wrapper completely
        var singleSite = ssoSiteMap[siteKeys[0]];

        // Hide the entire customer/site selection wrapper
        $("#customer-site-selection-wrapper").css("display", "none");
        $("#input-label-login-site-select").css("display", "none");
        $("#site-select").css("display", "none");
        $("#site-select-desc").css("display", "none");
        $(".selectdiv#siteSelectDiv .after").css("display", "none");
        $('#site-select').val(singleSite.siteKey);
    } else {
        // Scenario 3: Multiple sites - show site selection, hide customer name
        // Show the wrapper but hide customer name
        $("#customer-site-selection-wrapper").css("display", "block");
        $("#customer-id-param-desc").css("display", "none");

        $("#input-label-login-site-select").css("display", "block");
        $("#site-select").css("display", "block");
        $("#site-select-desc").css("display", "none");
        $(".selectdiv#siteSelectDiv .after").css("display", "block");
    }

    // Initial selection logic: if we have a pre-selected deviceID, choose its site
    if (ssoDeviceIDParam) {
        var foundSiteKey = null;
        $.each(siteKeys, function (idx, key) {
            var site = ssoSiteMap[key];
            $.each(site.devices, function (idx2, dev) {
                if (dev.deviceID === ssoDeviceIDParam) {
                    foundSiteKey = site.siteKey;
                    return false; // break inner loop
                }
            });
            if (foundSiteKey !== null) {
                return false; // break outer loop
            }
        });

        if (foundSiteKey !== null) {
            $('#site-select').val(foundSiteKey);
            ssoFillDevicesForSite(foundSiteKey);
            // Show Continue button instead of upload section directly
            // The change event on device-id-select will show the Continue button
            // Hide the loading spinner after populating dropdowns
            $("#loading-icon-location").hide();
            return;
        }
    }

    // Default: if exactly one site, we already selected it; otherwise use first site
    var initialSiteKey = siteKeys.length === 1 ? siteKeys[0] : $('#site-select').val();
    if (initialSiteKey) {
        ssoFillDevicesForSite(initialSiteKey);
    }
    // Note: The site-select change handler is in SSOUploadSection.jsp and calls ssoFillDevicesForSite()

    // Hide the loading spinner after populating dropdowns
    $("#loading-icon-location").hide();
}

// Helper to populate the information sections (right column) for SSO flow
function ssoPopulateSiteInfo(site) {
    if (!site) return;

    // For all scenarios, we don't show customer info in the title
    // Only show printing description if available
    var customerText = (site.printingDesc || "");
    $("#location-details-customer").html(customerText.trim());
    document.title = customerText.trim() || "Cloud Printing";

    // Populate site logo (probe via Image() so empty slot collapses when
    // the tenant has no branded logo configured or the endpoint 404s).
    (function () {
        var logoUrl = "/branding/image?siteBrandingKey=" + site.siteKey + "&image=logoImage";
        var probe = new Image();
        probe.onload = function () {
            $("#site-location-logo, #site-location-logo-top")
                .css("background-image", "url('" + logoUrl + "')")
                .show();
        };
        probe.onerror = function () {
            $("#site-location-logo, #site-location-logo-top").hide();
        };
        probe.src = logoUrl;
    })();

    // Populate location name
    var location = "<b>" + (site.siteName || "") + "</b>";
    $("#location-details-location-text").html(location);

    // Populate instructions (remove version information)
    if (site.instruction && site.instruction !== "" && site.instruction !== "<p><br></p>") {
        var instructionText = site.instruction.replaceAll("&quot;", "\"");
        // Remove version information in format "Version X.XX (XXXXX)" or similar patterns
        instructionText = instructionText.replace(/Version\s+[\d.]+\s*\(\d+\)\s*/gi, "");
        $("#location-details-instruction-text").html(instructionText);
        $("#location-details-instruction-text").css("display", "block");
    } else {
        $("#location-details-instruction-text").css("display", "none");
    }

    // Populate message
    if (site.message && site.message !== "" && site.message !== "<p><br></p>") {
        $("#location-details-message-text").html(site.message.replaceAll("&quot;", "\""));
        $("#location-details-message-text").css("display", "block");
    } else {
        $("#location-details-message-text").css("display", "none");
    }

    // Update labels if custom prompts are provided
    if (site.printerSelectPrompt && site.printerSelectPrompt !== '') {
        $("#input-label-login-select").html(site.printerSelectPrompt);
    }
    if (site.siteSelectPrompt && site.siteSelectPrompt !== '') {
        $("#input-label-login-site-select").html(site.siteSelectPrompt);
    }
}

// Helper to populate device-id-select based on selected site for SSO flow
function ssoFillDevicesForSite(siteKey) {
    $("#device-id-select").empty();
    var site = ssoSiteMap[siteKey];
    if (!site) {
        return;
    }

    // Populate the information sections for this site
    ssoPopulateSiteInfo(site);

    var deviceToSelect = "";
    $.each(site.devices, function (idx, dev) {
        var option = '<option value="' + dev.deviceID + '">' + dev.deviceIDDescription + '</option>';
        $('#device-id-select').append(option);
        if (ssoDeviceIDParam === dev.deviceID) {
            deviceToSelect = dev.deviceID;
        }
    });

    // Always render the printer dropdown for SSO so users can see and confirm
    // which printer they're sending to, even when there's only one option.
    // The Continue button is wired to the select's change event in SSOUploadSection.jsp.
    $("#input-label-login-select").css("display", "block");
    $("#input-label-login-select-name").css("display", "none");
    $("#device-id-select").css("display", "block");
    $(".selectdiv#printerSelectDiv .after").css("display", "block");
    $(".selectdiv#printerSelectDiv #device-id-param-desc").css("display", "none");

    if (deviceToSelect !== "") {
        $('#device-id-select').val(deviceToSelect).trigger('change');
    } else if (site.devices.length === 1) {
        // Pre-select the only option so the Continue button activates immediately.
        $('#device-id-select').val(site.devices[0].deviceID).trigger('change');
    } else {
        $('#device-id-select').trigger('change');
    }
}


function updateDeviceSelect(siteCode) {
    $("#device-id-select").empty();
    let option = '';
    let deviceList = [];
    let deviceToSelect = "";

    $.each(printLocations, function (index, item) {
        if (item.siteCode === siteCode && !(deviceList.indexOf(item.deviceID) > -1)) {
            deviceList.push(item.deviceID);
            option = '<option value="' + item.deviceID + '">' + item.printerName + '</option>';
            $('#device-id-select').append(option);

            if ($('#deviceIDParam').val() === item.deviceID) {
                deviceToSelect = item.deviceID;
            }
        }
    });

    if(deviceList.length === 1) {
        $("#input-label-login-select").css("display", "none");
        $("#input-label-login-select-name").css("display", "block");

        $("#device-id-select").css("display", "none");
        $(".selectdiv#printerSelectDiv .after").css("display", "none");
        $(".selectdiv#printerSelectDiv #device-id-param-desc").css("display", "block");
        $("#device-id-param-desc").text($("#device-id-select option:selected").text());
    } else {
        $("#input-label-login-select").css("display", "block");
        $("#input-label-login-select-name").css("display", "none");
        $(".selectdiv#printerSelectDiv .after").css("display", "none");
        $(".selectdiv#printerSelectDiv #device-id-param-desc").css("display", "none");
        $("#device-id-select").css("display", "block");
        $(".selectdiv#printerSelectDiv .after").css("display", "block");
    }

    if (deviceToSelect !== "") {
        $('#device-id-select').val(deviceToSelect).trigger('change');
    } else {
        $('#device-id-select').trigger('change');
    }
}

function removeNonNumeric(e) {
    e = e || window.event;
    var charCode = (typeof e.which == "undefined") ? e.keyCode : e.which;
    var charStr = String.fromCharCode(charCode);

    if (!charStr.match(/^[0-9]+$/))
        e.preventDefault();
}



const sendRecoveryEmail = function(email) {
    const recoveryRequest = function () {
        return new Promise(function(resolve, reject) {
            $("#loading").modal('show');

            let xhr = new XMLHttpRequest();
            try {
                xhr.open("POST", "/netzcore/cloudprinting/recoverpassword", true);
            } catch (e) {
                console.log("Ignoring invalid url");
            }
            xhr.timeout = 600000;

            xhr.onload = function () {
                if (this.status >= 200 && this.status < 300) {
                    var success = onSendRecoveryEmailFinished(xhr);

                    resolve(success);

                } else {
                    console.log("request failed", this.status, xhr.statusText);
                    resolve("request_failed");
                }
            };
            xhr.ontimeout = function (e) {
                console.log("timed out", this.status, xhr.statusText);
                resolve("timed_out");
            };

            xhr.onerror = function (e) {
                console.log("request failed", this.status, xhr.statusText);
                resolve("request_failed");
            };

            var formData = new FormData();
            formData.append("Email", email);

            xhr.send(formData);
        });
    };

    recoveryRequest().then(function (values) {
        if(values === "timed_out" || values === "request_failed") {
            $("#email-sent-msg").val("Password recovery has failed.");
        }
    });
}

const onSendRecoveryEmailFinished = function(xhr) {

    try {
        var jsonObj = JSON.parse(xhr.responseText);

        $('#forgot-password-sent-modal').on('shown.bs.modal', function () {
            $("#loading").modal('hide');
            $('#forgot-password-sent-ok').focus();
        });

        $('#forgot-password-sent-modal').modal("show");

        if(jsonObj.success == false) {
            $("#email-sent-msg").val("Password recovery has failed.");
        }
    } catch(err) {
        $("#email-sent-msg").val("Password recovery has failed.");
    }
};