using Microsoft.AspNetCore.Razor.TagHelpers;

namespace ItsMyLib.Components.TagHelpers;

public enum ImlProgressButtonMode
{
    // ReSharper disable once InconsistentNaming
    primary
}

public enum ImlProgressButtonStatus
{
    // ReSharper disable once InconsistentNaming
    active,

    // ReSharper disable once InconsistentNaming
    inactive,

    // ReSharper disable once InconsistentNaming
    disabled
}

[HtmlTargetElement("iml-progress-button")]
public class ImlProgressButtonTagHelper : TagHelper
{
    public ImlProgressButtonMode Mode { get; set; } = ImlProgressButtonMode.primary;
    public ImlProgressButtonStatus Status { get; set; } = ImlProgressButtonStatus.active;
    public int Progress { get; set; } = 0;
    public string? RedirectToUrl { get; set; } = null;

    public override void Process(TagHelperContext context, TagHelperOutput output) {
        output.Attributes.SetAttribute("style", "color: transparent");
        output.Attributes.SetAttribute("mode", Mode.ToString());
        output.Attributes.SetAttribute("status", Status.ToString());
        output.Attributes.SetAttribute("progress", Progress.ToString());
        if (!string.IsNullOrEmpty(RedirectToUrl))
            output.Attributes.SetAttribute("redirect-to-url", RedirectToUrl);
    }
}
