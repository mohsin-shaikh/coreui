import type { ComponentType } from 'react';

import ButtonDemo, { code as buttonDemoCode } from './button/button-demo';
import ButtonPrimary, {
  code as buttonPrimaryCode,
} from './button/button-primary';
import ButtonNeutral, {
  code as buttonNeutralCode,
} from './button/button-neutral';
import ButtonError, { code as buttonErrorCode } from './button/button-error';
import ButtonSize, { code as buttonSizeCode } from './button/button-size';
import ButtonDisabled, {
  code as buttonDisabledCode,
} from './button/button-disabled';
import ButtonWithIcon, {
  code as buttonWithIconCode,
} from './button/button-with-icon';
import ButtonFullWidth, {
  code as buttonFullWidthCode,
} from './button/button-full-width';
import ButtonAsChild, {
  code as buttonAsChildCode,
} from './button/button-as-child';
import ButtonComposition, {
  code as buttonCompositionCode,
} from './button/button-composition';
import ButtonGroupDemo, {
  code as buttonGroupDemoCode,
} from './button-group/button-group-demo';
import ButtonGroupSize, {
  code as buttonGroupSizeCode,
} from './button-group/button-group-size';
import ButtonGroupToggleGroup, {
  code as buttonGroupToggleGroupCode,
} from './button-group/button-group-toggle-group';
import CompactButtonDemo, {
  code as compactButtonDemoCode,
} from './compact-button/compact-button-demo';
import CompactButtonStroke, {
  code as compactButtonStrokeCode,
} from './compact-button/compact-button-stroke';
import CompactButtonGhost, {
  code as compactButtonGhostCode,
} from './compact-button/compact-button-ghost';
import CompactButtonWhite, {
  code as compactButtonWhiteCode,
} from './compact-button/compact-button-white';
import CompactButtonModifiable, {
  code as compactButtonModifiableCode,
} from './compact-button/compact-button-modifiable';
import CompactButtonSize, {
  code as compactButtonSizeCode,
} from './compact-button/compact-button-size';
import CompactButtonFullRadius, {
  code as compactButtonFullRadiusCode,
} from './compact-button/compact-button-full-radius';
import CompactButtonDisabled, {
  code as compactButtonDisabledCode,
} from './compact-button/compact-button-disabled';
import CompactButtonAsChild, {
  code as compactButtonAsChildCode,
} from './compact-button/compact-button-as-child';
import CompactButtonComposition, {
  code as compactButtonCompositionCode,
} from './compact-button/compact-button-composition';
import FancyButtonDemo, {
  code as fancyButtonDemoCode,
} from './fancy-button/fancy-button-demo';
import FancyButtonNeutral, {
  code as fancyButtonNeutralCode,
} from './fancy-button/fancy-button-neutral';
import FancyButtonPrimary, {
  code as fancyButtonPrimaryCode,
} from './fancy-button/fancy-button-primary';
import FancyButtonDestructive, {
  code as fancyButtonDestructiveCode,
} from './fancy-button/fancy-button-destructive';
import FancyButtonBasic, {
  code as fancyButtonBasicCode,
} from './fancy-button/fancy-button-basic';
import FancyButtonWithIcon, {
  code as fancyButtonWithIconCode,
} from './fancy-button/fancy-button-with-icon';
import FancyButtonSize, {
  code as fancyButtonSizeCode,
} from './fancy-button/fancy-button-size';
import FancyButtonDisabled, {
  code as fancyButtonDisabledCode,
} from './fancy-button/fancy-button-disabled';
import FancyButtonAsChild, {
  code as fancyButtonAsChildCode,
} from './fancy-button/fancy-button-as-child';
import FancyButtonComposition, {
  code as fancyButtonCompositionCode,
} from './fancy-button/fancy-button-composition';
import LinkButtonDemo, {
  code as linkButtonDemoCode,
} from './link-button/link-button-demo';
import LinkButtonGray, {
  code as linkButtonGrayCode,
} from './link-button/link-button-gray';
import LinkButtonBlack, {
  code as linkButtonBlackCode,
} from './link-button/link-button-black';
import LinkButtonPrimary, {
  code as linkButtonPrimaryCode,
} from './link-button/link-button-primary';
import LinkButtonError, {
  code as linkButtonErrorCode,
} from './link-button/link-button-error';
import LinkButtonModifiable, {
  code as linkButtonModifiableCode,
} from './link-button/link-button-modifiable';
import LinkButtonSize, {
  code as linkButtonSizeCode,
} from './link-button/link-button-size';
import LinkButtonUnderline, {
  code as linkButtonUnderlineCode,
} from './link-button/link-button-underline';
import LinkButtonWithIcon, {
  code as linkButtonWithIconCode,
} from './link-button/link-button-with-icon';
import LinkButtonDisabled, {
  code as linkButtonDisabledCode,
} from './link-button/link-button-disabled';
import LinkButtonAsChild, {
  code as linkButtonAsChildCode,
} from './link-button/link-button-as-child';
import LinkButtonComposition, {
  code as linkButtonCompositionCode,
} from './link-button/link-button-composition';
import AvatarGroupDemo, {
  code as avatarGroupDemoCode,
} from './avatar-group/avatar-group-demo';
import AvatarGroupSize, {
  code as avatarGroupSizeCode,
} from './avatar-group/avatar-group-size';
import AvatarGroupCompactDemo, {
  code as avatarGroupCompactDemoCode,
} from './avatar-group-compact/avatar-group-compact-demo';
import AvatarGroupCompactStroke, {
  code as avatarGroupCompactStrokeCode,
} from './avatar-group-compact/avatar-group-compact-stroke';
import AvatarGroupCompactSize, {
  code as avatarGroupCompactSizeCode,
} from './avatar-group-compact/avatar-group-compact-size';
import AvatarDemo, { code as avatarDemoCode } from './avatar/avatar-demo';
import AvatarColor, { code as avatarColorCode } from './avatar/avatar-color';
import AvatarSize, { code as avatarSizeCode } from './avatar/avatar-size';
import AvatarTextContent, {
  code as avatarTextContentCode,
} from './avatar/avatar-text-content';
import AvatarPlaceholder, {
  code as avatarPlaceholderCode,
} from './avatar/avatar-placeholder';
import AvatarStatus, { code as avatarStatusCode } from './avatar/avatar-status';
import AvatarNotification, {
  code as avatarNotificationCode,
} from './avatar/avatar-notification';
import AvatarBrandLogo, {
  code as avatarBrandLogoCode,
} from './avatar/avatar-brand-logo';
import AvatarIndicatorCustomSvg, {
  code as avatarIndicatorCustomSvgCode,
} from './avatar/avatar-indicator-custom-svg';
import AvatarAsLink, { code as avatarAsLinkCode } from './avatar/avatar-as-link';
import AvatarAsNextImage, {
  code as avatarAsNextImageCode,
} from './avatar/avatar-as-next-image';
import AvatarComposition, {
  code as avatarCompositionCode,
} from './avatar/avatar-composition';
import BadgeDemo, { code as badgeDemoCode } from './badge/badge-demo';
import BadgeFilled, { code as badgeFilledCode } from './badge/badge-filled';
import BadgeLight, { code as badgeLightCode } from './badge/badge-light';
import BadgeLighter, { code as badgeLighterCode } from './badge/badge-lighter';
import BadgeStroke, { code as badgeStrokeCode } from './badge/badge-stroke';
import BadgeColors, { code as badgeColorsCode } from './badge/badge-colors';
import BadgeSize, { code as badgeSizeCode } from './badge/badge-size';
import BadgeSquare, { code as badgeSquareCode } from './badge/badge-square';
import BadgeWithIcon, {
  code as badgeWithIconCode,
} from './badge/badge-with-icon';
import BadgeWithDot, { code as badgeWithDotCode } from './badge/badge-with-dot';
import BadgeDisabled, {
  code as badgeDisabledCode,
} from './badge/badge-disabled';
import BadgeAsChild, { code as badgeAsChildCode } from './badge/badge-as-child';
import BannerDemo, { code as bannerDemoCode } from './banner/banner-demo';
import BannerError, { code as bannerErrorCode } from './banner/banner-error';
import BannerWarning, {
  code as bannerWarningCode,
} from './banner/banner-warning';
import BannerSuccess, {
  code as bannerSuccessCode,
} from './banner/banner-success';
import BannerInformation, {
  code as bannerInformationCode,
} from './banner/banner-information';
import BannerFeature, {
  code as bannerFeatureCode,
} from './banner/banner-feature';
import DataTableRowSelection, {
  code as dataTableRowSelectionCode,
} from './data-table/data-table-row-selection';
import DividerDemo, { code as dividerDemoCode } from './divider/divider-demo';
import DividerLine, { code as dividerLineCode } from './divider/divider-line';
import DividerLineSpacing, {
  code as dividerLineSpacingCode,
} from './divider/divider-line-spacing';
import DividerLineText, {
  code as dividerLineTextCode,
} from './divider/divider-line-text';
import DividerText, { code as dividerTextCode } from './divider/divider-text';
import DividerSolidText, {
  code as dividerSolidTextCode,
} from './divider/divider-solid-text';
import DividerContent, {
  code as dividerContentCode,
} from './divider/divider-content';
import KbdDemo, { code as kbdDemoCode } from './kbd/kbd-demo';
import ProgressBarDemo, {
  code as progressBarDemoCode,
} from './progress-bar/progress-bar-demo';
import ProgressBarColor, {
  code as progressBarColorCode,
} from './progress-bar/progress-bar-color';
import ProgressBarWithLabel, {
  code as progressBarWithLabelCode,
} from './progress-bar/progress-bar-with-label';
import ProgressBarAdvanced, {
  code as progressBarAdvancedCode,
} from './progress-bar/progress-bar-advanced';
import ProgressCircleDemo, {
  code as progressCircleDemoCode,
} from './progress-circle/progress-circle-demo';
import ProgressCircleSize, {
  code as progressCircleSizeCode,
} from './progress-circle/progress-circle-size';
import RatingReview, { code as ratingReviewCode } from './rating/rating-review';
import RatingReviewWithLabel, {
  code as ratingReviewWithLabelCode,
} from './rating/rating-review-with-label';
import RatingCell, { code as ratingCellCode } from './rating/rating-cell';
import RatingBarStar, {
  code as ratingBarStarCode,
} from './rating/rating-bar-star';
import RatingBarHeart, {
  code as ratingBarHeartCode,
} from './rating/rating-bar-heart';
import RatingBarSingleSelectable, {
  code as ratingBarSingleSelectableCode,
} from './rating/rating-bar-single-selectable';
import RatingBarWithTextarea, {
  code as ratingBarWithTextareaCode,
} from './rating/rating-bar-with-textarea';
import StatusBadgeDemo, {
  code as statusBadgeDemoCode,
} from './status-badge/status-badge-demo';
import StatusBadgeDisabled, {
  code as statusBadgeDisabledCode,
} from './status-badge/status-badge-disabled';
import StatusBadgeCompleted, {
  code as statusBadgeCompletedCode,
} from './status-badge/status-badge-completed';
import StatusBadgeFailed, {
  code as statusBadgeFailedCode,
} from './status-badge/status-badge-failed';
import StatusBadgePending, {
  code as statusBadgePendingCode,
} from './status-badge/status-badge-pending';
import StatusBadgeAsChild, {
  code as statusBadgeAsChildCode,
} from './status-badge/status-badge-as-child';
import TagDemo, { code as tagDemoCode } from './tag/tag-demo';
import TagStroke, { code as tagStrokeCode } from './tag/tag-stroke';
import TagGray, { code as tagGrayCode } from './tag/tag-gray';
import TagDisabled, { code as tagDisabledCode } from './tag/tag-disabled';
import TagWithImage, { code as tagWithImageCode } from './tag/tag-with-image';
import TagWithAvatar, {
  code as tagWithAvatarCode,
} from './tag/tag-with-avatar';
import TagDismissable, {
  code as tagDismissableCode,
} from './tag/tag-dismissable';
import AlertDemo, { code as alertDemoCode } from './alert/alert-demo';
import AlertFilled, { code as alertFilledCode } from './alert/alert-filled';
import AlertLight, { code as alertLightCode } from './alert/alert-light';
import AlertLighter, { code as alertLighterCode } from './alert/alert-lighter';
import AlertStroke, { code as alertStrokeCode } from './alert/alert-stroke';
import AlertSizeXsmall, {
  code as alertSizeXsmallCode,
} from './alert/alert-size-xsmall';
import AlertSizeSmall, {
  code as alertSizeSmallCode,
} from './alert/alert-size-small';
import AlertSizeLarge, {
  code as alertSizeLargeCode,
} from './alert/alert-size-large';
import NotificationDemo, {
  code as notificationDemoCode,
} from './notification/notification-demo';
import NotificationVariants, {
  code as notificationVariantsCode,
} from './notification/notification-variants';
import NotificationWithAction, {
  code as notificationWithActionCode,
} from './notification/notification-with-action';
import NotificationWithLink, {
  code as notificationWithLinkCode,
} from './notification/notification-with-link';
import NotificationWithSecondaryAction, {
  code as notificationWithSecondaryActionCode,
} from './notification/notification-with-secondary-action';
import ToastDemo, { code as toastDemoCode } from './toast/toast-demo';
import ToastNonDismissable, {
  code as toastNonDismissableCode,
} from './toast/toast-non-dismissable';
import ToastSonnerOptions, {
  code as toastSonnerOptionsCode,
} from './toast/toast-sonner-options';
import TooltipDemo, { code as tooltipDemoCode } from './tooltip/tooltip-demo';
import TooltipLight, { code as tooltipLightCode } from './tooltip/tooltip-light';
import TooltipSize, { code as tooltipSizeCode } from './tooltip/tooltip-size';
import TooltipPosition, {
  code as tooltipPositionCode,
} from './tooltip/tooltip-position';
import TooltipHtmlContent, {
  code as tooltipHtmlContentCode,
} from './tooltip/tooltip-html-content';
import CheckboxDemo, { code as checkboxDemoCode } from './checkbox/checkbox-demo';
import CheckboxDisabled, {
  code as checkboxDisabledCode,
} from './checkbox/checkbox-disabled';
import CheckboxWithLabel, {
  code as checkboxWithLabelCode,
} from './checkbox/checkbox-with-label';
import CheckboxWithAdvancedLabel, {
  code as checkboxWithAdvancedLabelCode,
} from './checkbox/checkbox-with-advanced-label';
import ColorPickerDemo, {
  code as colorPickerDemoCode,
} from './color-picker/color-picker-demo';
import ColorPickerWithPopover, {
  code as colorPickerWithPopoverCode,
} from './color-picker/color-picker-with-popover';
import DatepickerDemo, {
  code as datepickerDemoCode,
} from './datepicker/datepicker-demo';
import DatepickerPopover, {
  code as datepickerPopoverCode,
} from './datepicker/datepicker-popover';
import DatepickerApproval, {
  code as datepickerApprovalCode,
} from './datepicker/datepicker-approval';
import DatepickerRange, {
  code as datepickerRangeCode,
} from './datepicker/datepicker-range';
import DigitInputDemo, {
  code as digitInputDemoCode,
} from './digit-input/digit-input-demo';
import DigitInputHasError, {
  code as digitInputHasErrorCode,
} from './digit-input/digit-input-has-error';
import DigitInputDisabled, {
  code as digitInputDisabledCode,
} from './digit-input/digit-input-disabled';
import DigitInputSquare, {
  code as digitInputSquareCode,
} from './digit-input/digit-input-square';
import FileUploadDemo, {
  code as fileUploadDemoCode,
} from './file-upload/file-upload-demo';
import FileFormatIconDemo, {
  code as fileFormatIconDemoCode,
} from './file-upload/file-format-icon-demo';
import HintDemo, { code as hintDemoCode } from './hint/hint-demo';
import HintDisabled, { code as hintDisabledCode } from './hint/hint-disabled';
import HintHasError, { code as hintHasErrorCode } from './hint/hint-has-error';
import InputDemo, { code as inputDemoCode } from './input/input-demo';
import InputIcon, { code as inputIconCode } from './input/input-icon';
import InputSize, { code as inputSizeCode } from './input/input-size';
import InputAffix, { code as inputAffixCode } from './input/input-affix';
import InputInlineAffix, {
  code as inputInlineAffixCode,
} from './input/input-inline-affix';
import InputWithLabelAndHint, {
  code as inputWithLabelAndHintCode,
} from './input/input-with-label-and-hint';
import InputWithKbd, { code as inputWithKbdCode } from './input/input-with-kbd';
import InputPassword, { code as inputPasswordCode } from './input/input-password';
import InputPasswordWithLevels, {
  code as inputPasswordWithLevelsCode,
} from './input/input-password-with-levels';
import InputDisabled, { code as inputDisabledCode } from './input/input-disabled';
import InputHasError, { code as inputHasErrorCode } from './input/input-has-error';
import InputWithButton, {
  code as inputWithButtonCode,
} from './input/input-with-button';
import InputPayment, { code as inputPaymentCode } from './input/input-payment';
import InputWithSelect, {
  code as inputWithSelectCode,
} from './input/input-with-select';
import InputWithInlineSelect, {
  code as inputWithInlineSelectCode,
} from './input/input-with-inline-select';
import InputWithTags, { code as inputWithTagsCode } from './input/input-with-tags';
import InputDateReactAria, {
  code as inputDateReactAriaCode,
} from './input/input-date-react-aria';
import InputCounterReactAria, {
  code as inputCounterReactAriaCode,
} from './input/input-counter-react-aria';
import InputComposition, {
  code as inputCompositionCode,
} from './input/input-composition';
import LabelDemo, { code as labelDemoCode } from './label/label-demo';
import RadioDemo, { code as radioDemoCode } from './radio/radio-demo';
import RadioDisabled, { code as radioDisabledCode } from './radio/radio-disabled';
import RadioWithLabel, {
  code as radioWithLabelCode,
} from './radio/radio-with-label';
import RadioWithAdvancedLabel, {
  code as radioWithAdvancedLabelCode,
} from './radio/radio-with-advanced-label';
import SelectDemo, { code as selectDemoCode } from './select/select-demo';
import SelectWithLabelAndHint, {
  code as selectWithLabelAndHintCode,
} from './select/select-with-label-and-hint';
import SelectIcons, { code as selectIconsCode } from './select/select-icons';
import SelectSize, { code as selectSizeCode } from './select/select-size';
import SelectCountry, {
  code as selectCountryCode,
} from './select/select-country';
import SelectPaymentMethod, {
  code as selectPaymentMethodCode,
} from './select/select-payment-method';
import SelectUser, { code as selectUserCode } from './select/select-user';
import SelectDisabled, {
  code as selectDisabledCode,
} from './select/select-disabled';
import SelectCompactPaging, {
  code as selectCompactPagingCode,
} from './select/select-compact-paging';
import SelectCompactCountry, {
  code as selectCompactCountryCode,
} from './select/select-compact-country';
import SelectCompactSize, {
  code as selectCompactSizeCode,
} from './select/select-compact-size';
import SelectInlineCountry, {
  code as selectInlineCountryCode,
} from './select/select-inline-country';
import SelectInlineWithInput, {
  code as selectInlineWithInputCode,
} from './select/select-inline-with-input';
import SelectCompactForInputWithInput, {
  code as selectCompactForInputWithInputCode,
} from './select/select-compact-for-input-with-input';
import SelectCompactForInputSize, {
  code as selectCompactForInputSizeCode,
} from './select/select-compact-for-input-size';
import SliderDemo, { code as sliderDemoCode } from './slider/slider-demo';
import SliderRange, { code as sliderRangeCode } from './slider/slider-range';
import SliderWithTooltip, {
  code as sliderWithTooltipCode,
} from './slider/slider-with-tooltip';
import SwitchDemo, { code as switchDemoCode } from './switch/switch-demo';
import SwitchDisabled, {
  code as switchDisabledCode,
} from './switch/switch-disabled';
import SwitchWithLabel, {
  code as switchWithLabelCode,
} from './switch/switch-with-label';
import SwitchWithAdvancedLabel, {
  code as switchWithAdvancedLabelCode,
} from './switch/switch-with-advanced-label';
import TextareaDemo, { code as textareaDemoCode } from './textarea/textarea-demo';
import TextareaInteractiveCounter, {
  code as textareaInteractiveCounterCode,
} from './textarea/textarea-interactive-counter';
import TextareaHasError, {
  code as textareaHasErrorCode,
} from './textarea/textarea-has-error';
import TextareaWithLabelAndHint, {
  code as textareaWithLabelAndHintCode,
} from './textarea/textarea-with-label-and-hint';
import TextareaDisabled, {
  code as textareaDisabledCode,
} from './textarea/textarea-disabled';
import TextareaSimple, {
  code as textareaSimpleCode,
} from './textarea/textarea-simple';
import TextareaSimpleResize, {
  code as textareaSimpleResizeCode,
} from './textarea/textarea-simple-resize';
import TextareaSimpleHasError, {
  code as textareaSimpleHasErrorCode,
} from './textarea/textarea-simple-has-error';
import TextareaSimpleDisabled, {
  code as textareaSimpleDisabledCode,
} from './textarea/textarea-simple-disabled';
import AccordionDemo, {
  code as accordionDemoCode,
} from './accordion/accordion-demo';
import AccordionArrowPosition, {
  code as accordionArrowPositionCode,
} from './accordion/accordion-arrow-position';
import BreadcrumbDemo, {
  code as breadcrumbDemoCode,
} from './breadcrumb/breadcrumb-demo';
import BreadcrumbAsLink, {
  code as breadcrumbAsLinkCode,
} from './breadcrumb/breadcrumb-as-link';
import BreadcrumbSlashSeparator, {
  code as breadcrumbSlashSeparatorCode,
} from './breadcrumb/breadcrumb-slash-separator';
import SegmentedControlDemo, {
  code as segmentedControlDemoCode,
} from './segmented-control/segmented-control-demo';
import SegmentedControlRounded, {
  code as segmentedControlRoundedCode,
} from './segmented-control/segmented-control-rounded';
import TabMenuHorizontalDemo, {
  code as tabMenuHorizontalDemoCode,
} from './tab-menu-horizontal/tab-menu-horizontal-demo';
import TabsDemo, { code as tabsDemoCode } from './v2/tabs-demo';
import V2SelectDemo, { code as v2SelectDemoCode } from './v2/select-demo';
import V2SwitchDemo, { code as v2SwitchDemoCode } from './v2/switch-demo';
import V2CheckboxDemo, { code as v2CheckboxDemoCode } from './v2/checkbox-demo';
import V2RadioDemo, { code as v2RadioDemoCode } from './v2/radio-demo';
import V2SliderDemo, { code as v2SliderDemoCode } from './v2/slider-demo';
import V2InputDemo, { code as v2InputDemoCode } from './v2/input-demo';
import V2TextareaDemo, { code as v2TextareaDemoCode } from './v2/textarea-demo';
import V2TooltipDemo, { code as v2TooltipDemoCode } from './v2/tooltip-demo';
import V2PopoverDemo, { code as v2PopoverDemoCode } from './v2/popover-demo';
import V2DialogDemo, { code as v2DialogDemoCode } from './v2/dialog-demo';
import V2DropdownDemo, { code as v2DropdownDemoCode } from './v2/dropdown-demo';
import V2InputClearDemo, { code as v2InputClearDemoCode } from './v2/input-clear-demo';
import V2ComboboxGroupsDemo, { code as v2ComboboxGroupsDemoCode } from './v2/combobox-groups-demo';
import V2AutocompleteGroupsDemo, { code as v2AutocompleteGroupsDemoCode } from './v2/autocomplete-groups-demo';
import V2DropdownOptionsDemo, { code as v2DropdownOptionsDemoCode } from './v2/dropdown-options-demo';
import V2SelectSearchDemo, { code as v2SelectSearchDemoCode } from './v2/select-search-demo';
import V2CheckboxGroupDemo, { code as v2CheckboxGroupDemoCode } from './v2/checkbox-group-demo';
import V2DrawerDemo, { code as v2DrawerDemoCode } from './v2/drawer-demo';
import V2AccordionDemo, { code as v2AccordionDemoCode } from './v2/accordion-demo';
import V2ButtonDemo, { code as v2ButtonDemoCode } from './v2/button-demo';
import V2ButtonCompositionDemo, { code as v2ButtonCompositionDemoCode } from './v2/button-composition-demo';
import V2ButtonRetryDemo, { code as v2ButtonRetryDemoCode } from './v2/button-retry-demo';
import V2ButtonLinkDemo, { code as v2ButtonLinkDemoCode } from './v2/button-link-demo';
import V2ButtonFullWidthDemo, { code as v2ButtonFullWidthDemoCode } from './v2/button-full-width-demo';
import V2ButtonWithIconDemo, { code as v2ButtonWithIconDemoCode } from './v2/button-with-icon-demo';
import V2ButtonDisabledDemo, { code as v2ButtonDisabledDemoCode } from './v2/button-disabled-demo';
import V2ButtonSizeDemo, { code as v2ButtonSizeDemoCode } from './v2/button-size-demo';
import V2ButtonErrorDemo, { code as v2ButtonErrorDemoCode } from './v2/button-error-demo';
import V2ButtonNeutralDemo, { code as v2ButtonNeutralDemoCode } from './v2/button-neutral-demo';
import V2ButtonPrimaryDemo, { code as v2ButtonPrimaryDemoCode } from './v2/button-primary-demo';
import V2ButtonPendingDemo, { code as v2ButtonPendingDemoCode } from './v2/button-pending-demo';
import V2ButtonGroupDemo, { code as v2ButtonGroupDemoCode } from './v2/button-group-demo';
import V2SegmentedControlDemo, { code as v2SegmentedControlDemoCode } from './v2/segmented-control-demo';
import V2DigitInputDemo, { code as v2DigitInputDemoCode } from './v2/digit-input-demo';
import V2ProgressBarDemo, { code as v2ProgressBarDemoCode } from './v2/progress-bar-demo';
import V2PaginationDemo, { code as v2PaginationDemoCode } from './v2/pagination-demo';
import V2ProgressCircleDemo, { code as v2ProgressCircleDemoCode } from './v2/progress-circle-demo';
import V2AvatarDemo, { code as v2AvatarDemoCode } from './v2/avatar-demo';
import V2RatingDemo, { code as v2RatingDemoCode } from './v2/rating-demo';
import V2DividerDemo, { code as v2DividerDemoCode } from './v2/divider-demo';
import V2CollapsibleDemo, { code as v2CollapsibleDemoCode } from './v2/collapsible-demo';
import V2LabelDemo, { code as v2LabelDemoCode } from './v2/label-demo';
import V2FieldDemo, { code as v2FieldDemoCode } from './v2/field-demo';
import V2NumberInputDemo, { code as v2NumberInputDemoCode } from './v2/number-input-demo';
import V2PasswordInputDemo, { code as v2PasswordInputDemoCode } from './v2/password-input-demo';
import V2ToggleDemo, { code as v2ToggleDemoCode } from './v2/toggle-demo';
import V2ScrollAreaDemo, { code as v2ScrollAreaDemoCode } from './v2/scroll-area-demo';
import V2ToolbarDemo, { code as v2ToolbarDemoCode } from './v2/toolbar-demo';
import V2AlertDialogDemo, { code as v2AlertDialogDemoCode } from './v2/alert-dialog-demo';
import V2ListboxDemo, { code as v2ListboxDemoCode } from './v2/listbox-demo';
import V2AutocompleteDemo, { code as v2AutocompleteDemoCode } from './v2/autocomplete-demo';
import V2ComboboxDemo, { code as v2ComboboxDemoCode } from './v2/combobox-demo';
import V2CommandDemo, { code as v2CommandDemoCode } from './v2/command-demo';
import V2HoverCardDemo, { code as v2HoverCardDemoCode } from './v2/hover-card-demo';
import V2MenubarDemo, { code as v2MenubarDemoCode } from './v2/menubar-demo';
import V2MeterDemo, { code as v2MeterDemoCode } from './v2/meter-demo';
import V2TimelineDemo, { code as v2TimelineDemoCode } from './v2/timeline-demo';
import V2ResizableDemo, { code as v2ResizableDemoCode } from './v2/resizable-demo';
import V2FileInputDemo, { code as v2FileInputDemoCode } from './v2/file-input-demo';
import V2ToastDemo, { code as v2ToastDemoCode } from './v2/toast-demo';
import V2CalendarDemo, { code as v2CalendarDemoCode } from './v2/calendar-demo';
import V2DateInputDemo, { code as v2DateInputDemoCode } from './v2/date-input-demo';
import V2TimeInputDemo, { code as v2TimeInputDemoCode } from './v2/time-input-demo';
import V2ColorPickerDemo, { code as v2ColorPickerDemoCode } from './v2/color-picker-demo';
import V2NavigationMenuDemo, { code as v2NavigationMenuDemoCode } from './v2/navigation-menu-demo';
import V2CarouselDemo, { code as v2CarouselDemoCode } from './v2/carousel-demo';
import V2PreferencesDemo, { code as v2PreferencesDemoCode } from './v2/preferences-demo';
import V2TokenInputDemo, { code as v2TokenInputDemoCode } from './v2/token-input-demo';
import V2TriggerMenuDemo, { code as v2TriggerMenuDemoCode } from './v2/trigger-menu-demo';
import V2ImageCropperDemo, { code as v2ImageCropperDemoCode } from './v2/image-cropper-demo';
import V2WaterfallDemo, { code as v2WaterfallDemoCode } from './v2/waterfall-demo';
import V2TreeDemo, { code as v2TreeDemoCode } from './v2/tree-demo';
import V2DatePickerDemo, { code as v2DatePickerDemoCode } from './v2/date-picker-demo';
import TabMenuHorizontalOverflowing, {
  code as tabMenuHorizontalOverflowingCode,
} from './tab-menu-horizontal/tab-menu-horizontal-overflowing';
import TabMenuVerticalDemo, {
  code as tabMenuVerticalDemoCode,
} from './tab-menu-vertical/tab-menu-vertical-demo';
import TabMenuVerticalWithHeading, {
  code as tabMenuVerticalWithHeadingCode,
} from './tab-menu-vertical/tab-menu-vertical-with-heading';
import TabMenuVerticalStyledContainer, {
  code as tabMenuVerticalStyledContainerCode,
} from './tab-menu-vertical/tab-menu-vertical-styled-container';
import DotStepperDemo, {
  code as dotStepperDemoCode,
} from './dot-stepper/dot-stepper-demo';
import DotStepperSize, {
  code as dotStepperSizeCode,
} from './dot-stepper/dot-stepper-size';
import DotStepperWithRadixTabs, {
  code as dotStepperWithRadixTabsCode,
} from './dot-stepper/dot-stepper-with-radix-tabs';
import HorizontalStepperDemo, {
  code as horizontalStepperDemoCode,
} from './horizontal-stepper/horizontal-stepper-demo';
import HorizontalStepperWithRadixTabs, {
  code as horizontalStepperWithRadixTabsCode,
} from './horizontal-stepper/horizontal-stepper-with-radix-tabs';
import PaginationDemo, {
  code as paginationDemoCode,
} from './pagination/pagination-demo';
import PaginationRounded, {
  code as paginationRoundedCode,
} from './pagination/pagination-rounded';
import PaginationGroup, {
  code as paginationGroupCode,
} from './pagination/pagination-group';
import PaginationAsLink, {
  code as paginationAsLinkCode,
} from './pagination/pagination-as-link';
import VerticalStepperDemo, {
  code as verticalStepperDemoCode,
} from './vertical-stepper/vertical-stepper-demo';
import VerticalStepperWithRadixTabs, {
  code as verticalStepperWithRadixTabsCode,
} from './vertical-stepper/vertical-stepper-with-radix-tabs';
import CommandMenuDemo, {
  code as commandMenuDemoCode,
} from './command-menu/command-menu-demo';
import DrawerDemo, { code as drawerDemoCode } from './drawer/drawer-demo';
import DrawerBasic, { code as drawerBasicCode } from './drawer/drawer-basic';
import DropdownDemo, {
  code as dropdownDemoCode,
} from './dropdown/dropdown-demo';
import DropdownSubMenu, {
  code as dropdownSubMenuCode,
} from './dropdown/dropdown-sub-menu';
import ModalDemo, { code as modalDemoCode } from './modal/modal-demo';
import ModalWithHeader, {
  code as modalWithHeaderCode,
} from './modal/modal-with-header';
import PopoverDemo, { code as popoverDemoCode } from './popover/popover-demo';
import PopoverPosition, {
  code as popoverPositionCode,
} from './popover/popover-position';

export const Index: Record<
  string,
  {
    component: ComponentType;
    code: string;
  }
> = {
  'button-demo': {
    component: ButtonDemo,
    code: buttonDemoCode,
  },
  'button-primary': {
    component: ButtonPrimary,
    code: buttonPrimaryCode,
  },
  'button-neutral': {
    component: ButtonNeutral,
    code: buttonNeutralCode,
  },
  'button-error': {
    component: ButtonError,
    code: buttonErrorCode,
  },
  'button-size': {
    component: ButtonSize,
    code: buttonSizeCode,
  },
  'button-disabled': {
    component: ButtonDisabled,
    code: buttonDisabledCode,
  },
  'button-with-icon': {
    component: ButtonWithIcon,
    code: buttonWithIconCode,
  },
  'button-full-width': {
    component: ButtonFullWidth,
    code: buttonFullWidthCode,
  },
  'button-as-child': {
    component: ButtonAsChild,
    code: buttonAsChildCode,
  },
  'button-composition': {
    component: ButtonComposition,
    code: buttonCompositionCode,
  },
  'button-group-demo': {
    component: ButtonGroupDemo,
    code: buttonGroupDemoCode,
  },
  'button-group-size': {
    component: ButtonGroupSize,
    code: buttonGroupSizeCode,
  },
  'button-group-toggle-group': {
    component: ButtonGroupToggleGroup,
    code: buttonGroupToggleGroupCode,
  },
  'compact-button-demo': {
    component: CompactButtonDemo,
    code: compactButtonDemoCode,
  },
  'compact-button-stroke': {
    component: CompactButtonStroke,
    code: compactButtonStrokeCode,
  },
  'compact-button-ghost': {
    component: CompactButtonGhost,
    code: compactButtonGhostCode,
  },
  'compact-button-white': {
    component: CompactButtonWhite,
    code: compactButtonWhiteCode,
  },
  'compact-button-modifiable': {
    component: CompactButtonModifiable,
    code: compactButtonModifiableCode,
  },
  'compact-button-size': {
    component: CompactButtonSize,
    code: compactButtonSizeCode,
  },
  'compact-button-full-radius': {
    component: CompactButtonFullRadius,
    code: compactButtonFullRadiusCode,
  },
  'compact-button-disabled': {
    component: CompactButtonDisabled,
    code: compactButtonDisabledCode,
  },
  'compact-button-as-child': {
    component: CompactButtonAsChild,
    code: compactButtonAsChildCode,
  },
  'compact-button-composition': {
    component: CompactButtonComposition,
    code: compactButtonCompositionCode,
  },
  'fancy-button-demo': {
    component: FancyButtonDemo,
    code: fancyButtonDemoCode,
  },
  'fancy-button-neutral': {
    component: FancyButtonNeutral,
    code: fancyButtonNeutralCode,
  },
  'fancy-button-primary': {
    component: FancyButtonPrimary,
    code: fancyButtonPrimaryCode,
  },
  'fancy-button-destructive': {
    component: FancyButtonDestructive,
    code: fancyButtonDestructiveCode,
  },
  'fancy-button-basic': {
    component: FancyButtonBasic,
    code: fancyButtonBasicCode,
  },
  'fancy-button-with-icon': {
    component: FancyButtonWithIcon,
    code: fancyButtonWithIconCode,
  },
  'fancy-button-size': {
    component: FancyButtonSize,
    code: fancyButtonSizeCode,
  },
  'fancy-button-disabled': {
    component: FancyButtonDisabled,
    code: fancyButtonDisabledCode,
  },
  'fancy-button-as-child': {
    component: FancyButtonAsChild,
    code: fancyButtonAsChildCode,
  },
  'fancy-button-composition': {
    component: FancyButtonComposition,
    code: fancyButtonCompositionCode,
  },
  'link-button-demo': {
    component: LinkButtonDemo,
    code: linkButtonDemoCode,
  },
  'link-button-gray': {
    component: LinkButtonGray,
    code: linkButtonGrayCode,
  },
  'link-button-black': {
    component: LinkButtonBlack,
    code: linkButtonBlackCode,
  },
  'link-button-primary': {
    component: LinkButtonPrimary,
    code: linkButtonPrimaryCode,
  },
  'link-button-error': {
    component: LinkButtonError,
    code: linkButtonErrorCode,
  },
  'link-button-modifiable': {
    component: LinkButtonModifiable,
    code: linkButtonModifiableCode,
  },
  'link-button-size': {
    component: LinkButtonSize,
    code: linkButtonSizeCode,
  },
  'link-button-underline': {
    component: LinkButtonUnderline,
    code: linkButtonUnderlineCode,
  },
  'link-button-with-icon': {
    component: LinkButtonWithIcon,
    code: linkButtonWithIconCode,
  },
  'link-button-disabled': {
    component: LinkButtonDisabled,
    code: linkButtonDisabledCode,
  },
  'link-button-as-child': {
    component: LinkButtonAsChild,
    code: linkButtonAsChildCode,
  },
  'link-button-composition': {
    component: LinkButtonComposition,
    code: linkButtonCompositionCode,
  },
  'avatar-group-demo': {
    component: AvatarGroupDemo,
    code: avatarGroupDemoCode,
  },
  'avatar-group-size': {
    component: AvatarGroupSize,
    code: avatarGroupSizeCode,
  },
  'avatar-group-compact-demo': {
    component: AvatarGroupCompactDemo,
    code: avatarGroupCompactDemoCode,
  },
  'avatar-group-compact-stroke': {
    component: AvatarGroupCompactStroke,
    code: avatarGroupCompactStrokeCode,
  },
  'avatar-group-compact-size': {
    component: AvatarGroupCompactSize,
    code: avatarGroupCompactSizeCode,
  },
  'avatar-demo': {
    component: AvatarDemo,
    code: avatarDemoCode,
  },
  'avatar-color': {
    component: AvatarColor,
    code: avatarColorCode,
  },
  'avatar-size': {
    component: AvatarSize,
    code: avatarSizeCode,
  },
  'avatar-text-content': {
    component: AvatarTextContent,
    code: avatarTextContentCode,
  },
  'avatar-placeholder': {
    component: AvatarPlaceholder,
    code: avatarPlaceholderCode,
  },
  'avatar-status': {
    component: AvatarStatus,
    code: avatarStatusCode,
  },
  'avatar-notification': {
    component: AvatarNotification,
    code: avatarNotificationCode,
  },
  'avatar-brand-logo': {
    component: AvatarBrandLogo,
    code: avatarBrandLogoCode,
  },
  'avatar-indicator-custom-svg': {
    component: AvatarIndicatorCustomSvg,
    code: avatarIndicatorCustomSvgCode,
  },
  'avatar-as-link': {
    component: AvatarAsLink,
    code: avatarAsLinkCode,
  },
  'avatar-as-next-image': {
    component: AvatarAsNextImage,
    code: avatarAsNextImageCode,
  },
  'avatar-composition': {
    component: AvatarComposition,
    code: avatarCompositionCode,
  },
  'badge-demo': {
    component: BadgeDemo,
    code: badgeDemoCode,
  },
  'badge-filled': {
    component: BadgeFilled,
    code: badgeFilledCode,
  },
  'badge-light': {
    component: BadgeLight,
    code: badgeLightCode,
  },
  'badge-lighter': {
    component: BadgeLighter,
    code: badgeLighterCode,
  },
  'badge-stroke': {
    component: BadgeStroke,
    code: badgeStrokeCode,
  },
  'badge-colors': {
    component: BadgeColors,
    code: badgeColorsCode,
  },
  'badge-size': {
    component: BadgeSize,
    code: badgeSizeCode,
  },
  'badge-square': {
    component: BadgeSquare,
    code: badgeSquareCode,
  },
  'badge-with-icon': {
    component: BadgeWithIcon,
    code: badgeWithIconCode,
  },
  'badge-with-dot': {
    component: BadgeWithDot,
    code: badgeWithDotCode,
  },
  'badge-disabled': {
    component: BadgeDisabled,
    code: badgeDisabledCode,
  },
  'badge-as-child': {
    component: BadgeAsChild,
    code: badgeAsChildCode,
  },
  'banner-demo': {
    component: BannerDemo,
    code: bannerDemoCode,
  },
  'banner-error': {
    component: BannerError,
    code: bannerErrorCode,
  },
  'banner-warning': {
    component: BannerWarning,
    code: bannerWarningCode,
  },
  'banner-success': {
    component: BannerSuccess,
    code: bannerSuccessCode,
  },
  'banner-information': {
    component: BannerInformation,
    code: bannerInformationCode,
  },
  'banner-feature': {
    component: BannerFeature,
    code: bannerFeatureCode,
  },
  'data-table-row-selection': {
    component: DataTableRowSelection,
    code: dataTableRowSelectionCode,
  },
  'divider-demo': {
    component: DividerDemo,
    code: dividerDemoCode,
  },
  'divider-line': {
    component: DividerLine,
    code: dividerLineCode,
  },
  'divider-line-spacing': {
    component: DividerLineSpacing,
    code: dividerLineSpacingCode,
  },
  'divider-line-text': {
    component: DividerLineText,
    code: dividerLineTextCode,
  },
  'divider-text': {
    component: DividerText,
    code: dividerTextCode,
  },
  'divider-solid-text': {
    component: DividerSolidText,
    code: dividerSolidTextCode,
  },
  'divider-content': {
    component: DividerContent,
    code: dividerContentCode,
  },
  'kbd-demo': {
    component: KbdDemo,
    code: kbdDemoCode,
  },
  'progress-bar-demo': {
    component: ProgressBarDemo,
    code: progressBarDemoCode,
  },
  'progress-bar-color': {
    component: ProgressBarColor,
    code: progressBarColorCode,
  },
  'progress-bar-with-label': {
    component: ProgressBarWithLabel,
    code: progressBarWithLabelCode,
  },
  'progress-bar-advanced': {
    component: ProgressBarAdvanced,
    code: progressBarAdvancedCode,
  },
  'progress-circle-demo': {
    component: ProgressCircleDemo,
    code: progressCircleDemoCode,
  },
  'progress-circle-size': {
    component: ProgressCircleSize,
    code: progressCircleSizeCode,
  },
  'rating-review': {
    component: RatingReview,
    code: ratingReviewCode,
  },
  'rating-review-with-label': {
    component: RatingReviewWithLabel,
    code: ratingReviewWithLabelCode,
  },
  'rating-cell': {
    component: RatingCell,
    code: ratingCellCode,
  },
  'rating-bar-star': {
    component: RatingBarStar,
    code: ratingBarStarCode,
  },
  'rating-bar-heart': {
    component: RatingBarHeart,
    code: ratingBarHeartCode,
  },
  'rating-bar-single-selectable': {
    component: RatingBarSingleSelectable,
    code: ratingBarSingleSelectableCode,
  },
  'rating-bar-with-textarea': {
    component: RatingBarWithTextarea,
    code: ratingBarWithTextareaCode,
  },
  'status-badge-demo': {
    component: StatusBadgeDemo,
    code: statusBadgeDemoCode,
  },
  'status-badge-disabled': {
    component: StatusBadgeDisabled,
    code: statusBadgeDisabledCode,
  },
  'status-badge-completed': {
    component: StatusBadgeCompleted,
    code: statusBadgeCompletedCode,
  },
  'status-badge-failed': {
    component: StatusBadgeFailed,
    code: statusBadgeFailedCode,
  },
  'status-badge-pending': {
    component: StatusBadgePending,
    code: statusBadgePendingCode,
  },
  'status-badge-as-child': {
    component: StatusBadgeAsChild,
    code: statusBadgeAsChildCode,
  },
  'tag-demo': {
    component: TagDemo,
    code: tagDemoCode,
  },
  'tag-stroke': {
    component: TagStroke,
    code: tagStrokeCode,
  },
  'tag-gray': {
    component: TagGray,
    code: tagGrayCode,
  },
  'tag-disabled': {
    component: TagDisabled,
    code: tagDisabledCode,
  },
  'tag-with-image': {
    component: TagWithImage,
    code: tagWithImageCode,
  },
  'tag-with-avatar': {
    component: TagWithAvatar,
    code: tagWithAvatarCode,
  },
  'tag-dismissable': {
    component: TagDismissable,
    code: tagDismissableCode,
  },
  'alert-demo': {
    component: AlertDemo,
    code: alertDemoCode,
  },
  'alert-filled': {
    component: AlertFilled,
    code: alertFilledCode,
  },
  'alert-light': {
    component: AlertLight,
    code: alertLightCode,
  },
  'alert-lighter': {
    component: AlertLighter,
    code: alertLighterCode,
  },
  'alert-stroke': {
    component: AlertStroke,
    code: alertStrokeCode,
  },
  'alert-size-xsmall': {
    component: AlertSizeXsmall,
    code: alertSizeXsmallCode,
  },
  'alert-size-small': {
    component: AlertSizeSmall,
    code: alertSizeSmallCode,
  },
  'alert-size-large': {
    component: AlertSizeLarge,
    code: alertSizeLargeCode,
  },
  'notification-demo': {
    component: NotificationDemo,
    code: notificationDemoCode,
  },
  'notification-variants': {
    component: NotificationVariants,
    code: notificationVariantsCode,
  },
  'notification-with-action': {
    component: NotificationWithAction,
    code: notificationWithActionCode,
  },
  'notification-with-link': {
    component: NotificationWithLink,
    code: notificationWithLinkCode,
  },
  'notification-with-secondary-action': {
    component: NotificationWithSecondaryAction,
    code: notificationWithSecondaryActionCode,
  },
  'toast-demo': {
    component: ToastDemo,
    code: toastDemoCode,
  },
  'toast-non-dismissable': {
    component: ToastNonDismissable,
    code: toastNonDismissableCode,
  },
  'toast-sonner-options': {
    component: ToastSonnerOptions,
    code: toastSonnerOptionsCode,
  },
  'tooltip-demo': {
    component: TooltipDemo,
    code: tooltipDemoCode,
  },
  'tooltip-light': {
    component: TooltipLight,
    code: tooltipLightCode,
  },
  'tooltip-size': {
    component: TooltipSize,
    code: tooltipSizeCode,
  },
  'tooltip-position': {
    component: TooltipPosition,
    code: tooltipPositionCode,
  },
  'tooltip-html-content': {
    component: TooltipHtmlContent,
    code: tooltipHtmlContentCode,
  },
  'checkbox-demo': {
    component: CheckboxDemo,
    code: checkboxDemoCode,
  },
  'checkbox-disabled': {
    component: CheckboxDisabled,
    code: checkboxDisabledCode,
  },
  'checkbox-with-label': {
    component: CheckboxWithLabel,
    code: checkboxWithLabelCode,
  },
  'checkbox-with-advanced-label': {
    component: CheckboxWithAdvancedLabel,
    code: checkboxWithAdvancedLabelCode,
  },
  'color-picker-demo': {
    component: ColorPickerDemo,
    code: colorPickerDemoCode,
  },
  'color-picker-with-popover': {
    component: ColorPickerWithPopover,
    code: colorPickerWithPopoverCode,
  },
  'datepicker-demo': {
    component: DatepickerDemo,
    code: datepickerDemoCode,
  },
  'datepicker-popover': {
    component: DatepickerPopover,
    code: datepickerPopoverCode,
  },
  'datepicker-approval': {
    component: DatepickerApproval,
    code: datepickerApprovalCode,
  },
  'datepicker-range': {
    component: DatepickerRange,
    code: datepickerRangeCode,
  },
  'digit-input-demo': {
    component: DigitInputDemo,
    code: digitInputDemoCode,
  },
  'digit-input-has-error': {
    component: DigitInputHasError,
    code: digitInputHasErrorCode,
  },
  'digit-input-disabled': {
    component: DigitInputDisabled,
    code: digitInputDisabledCode,
  },
  'digit-input-square': {
    component: DigitInputSquare,
    code: digitInputSquareCode,
  },
  'file-upload-demo': {
    component: FileUploadDemo,
    code: fileUploadDemoCode,
  },
  'file-format-icon-demo': {
    component: FileFormatIconDemo,
    code: fileFormatIconDemoCode,
  },
  'hint-demo': {
    component: HintDemo,
    code: hintDemoCode,
  },
  'hint-disabled': {
    component: HintDisabled,
    code: hintDisabledCode,
  },
  'hint-has-error': {
    component: HintHasError,
    code: hintHasErrorCode,
  },
  'input-demo': {
    component: InputDemo,
    code: inputDemoCode,
  },
  'input-icon': {
    component: InputIcon,
    code: inputIconCode,
  },
  'input-size': {
    component: InputSize,
    code: inputSizeCode,
  },
  'input-affix': {
    component: InputAffix,
    code: inputAffixCode,
  },
  'input-inline-affix': {
    component: InputInlineAffix,
    code: inputInlineAffixCode,
  },
  'input-with-label-and-hint': {
    component: InputWithLabelAndHint,
    code: inputWithLabelAndHintCode,
  },
  'input-with-kbd': {
    component: InputWithKbd,
    code: inputWithKbdCode,
  },
  'input-password': {
    component: InputPassword,
    code: inputPasswordCode,
  },
  'input-password-with-levels': {
    component: InputPasswordWithLevels,
    code: inputPasswordWithLevelsCode,
  },
  'input-disabled': {
    component: InputDisabled,
    code: inputDisabledCode,
  },
  'input-has-error': {
    component: InputHasError,
    code: inputHasErrorCode,
  },
  'input-with-button': {
    component: InputWithButton,
    code: inputWithButtonCode,
  },
  'input-payment': {
    component: InputPayment,
    code: inputPaymentCode,
  },
  'input-with-select': {
    component: InputWithSelect,
    code: inputWithSelectCode,
  },
  'input-with-inline-select': {
    component: InputWithInlineSelect,
    code: inputWithInlineSelectCode,
  },
  'input-with-tags': {
    component: InputWithTags,
    code: inputWithTagsCode,
  },
  'input-date-react-aria': {
    component: InputDateReactAria,
    code: inputDateReactAriaCode,
  },
  'input-counter-react-aria': {
    component: InputCounterReactAria,
    code: inputCounterReactAriaCode,
  },
  'input-composition': {
    component: InputComposition,
    code: inputCompositionCode,
  },
  'label-demo': {
    component: LabelDemo,
    code: labelDemoCode,
  },
  'radio-demo': {
    component: RadioDemo,
    code: radioDemoCode,
  },
  'radio-disabled': {
    component: RadioDisabled,
    code: radioDisabledCode,
  },
  'radio-with-label': {
    component: RadioWithLabel,
    code: radioWithLabelCode,
  },
  'radio-with-advanced-label': {
    component: RadioWithAdvancedLabel,
    code: radioWithAdvancedLabelCode,
  },
  'select-demo': {
    component: SelectDemo,
    code: selectDemoCode,
  },
  'select-with-label-and-hint': {
    component: SelectWithLabelAndHint,
    code: selectWithLabelAndHintCode,
  },
  'select-icons': {
    component: SelectIcons,
    code: selectIconsCode,
  },
  'select-size': {
    component: SelectSize,
    code: selectSizeCode,
  },
  'select-country': {
    component: SelectCountry,
    code: selectCountryCode,
  },
  'select-payment-method': {
    component: SelectPaymentMethod,
    code: selectPaymentMethodCode,
  },
  'select-user': {
    component: SelectUser,
    code: selectUserCode,
  },
  'select-disabled': {
    component: SelectDisabled,
    code: selectDisabledCode,
  },
  'select-compact-paging': {
    component: SelectCompactPaging,
    code: selectCompactPagingCode,
  },
  'select-compact-country': {
    component: SelectCompactCountry,
    code: selectCompactCountryCode,
  },
  'select-compact-size': {
    component: SelectCompactSize,
    code: selectCompactSizeCode,
  },
  'select-inline-country': {
    component: SelectInlineCountry,
    code: selectInlineCountryCode,
  },
  'select-inline-with-input': {
    component: SelectInlineWithInput,
    code: selectInlineWithInputCode,
  },
  'select-compact-for-input-with-input': {
    component: SelectCompactForInputWithInput,
    code: selectCompactForInputWithInputCode,
  },
  'select-compact-for-input-size': {
    component: SelectCompactForInputSize,
    code: selectCompactForInputSizeCode,
  },
  'slider-demo': {
    component: SliderDemo,
    code: sliderDemoCode,
  },
  'slider-range': {
    component: SliderRange,
    code: sliderRangeCode,
  },
  'slider-with-tooltip': {
    component: SliderWithTooltip,
    code: sliderWithTooltipCode,
  },
  'switch-demo': {
    component: SwitchDemo,
    code: switchDemoCode,
  },
  'switch-disabled': {
    component: SwitchDisabled,
    code: switchDisabledCode,
  },
  'switch-with-label': {
    component: SwitchWithLabel,
    code: switchWithLabelCode,
  },
  'switch-with-advanced-label': {
    component: SwitchWithAdvancedLabel,
    code: switchWithAdvancedLabelCode,
  },
  'textarea-demo': {
    component: TextareaDemo,
    code: textareaDemoCode,
  },
  'textarea-interactive-counter': {
    component: TextareaInteractiveCounter,
    code: textareaInteractiveCounterCode,
  },
  'textarea-has-error': {
    component: TextareaHasError,
    code: textareaHasErrorCode,
  },
  'textarea-with-label-and-hint': {
    component: TextareaWithLabelAndHint,
    code: textareaWithLabelAndHintCode,
  },
  'textarea-disabled': {
    component: TextareaDisabled,
    code: textareaDisabledCode,
  },
  'textarea-simple': {
    component: TextareaSimple,
    code: textareaSimpleCode,
  },
  'textarea-simple-resize': {
    component: TextareaSimpleResize,
    code: textareaSimpleResizeCode,
  },
  'textarea-simple-has-error': {
    component: TextareaSimpleHasError,
    code: textareaSimpleHasErrorCode,
  },
  'textarea-simple-disabled': {
    component: TextareaSimpleDisabled,
    code: textareaSimpleDisabledCode,
  },
  'accordion-demo': {
    component: AccordionDemo,
    code: accordionDemoCode,
  },
  'accordion-arrow-position': {
    component: AccordionArrowPosition,
    code: accordionArrowPositionCode,
  },
  'breadcrumb-demo': {
    component: BreadcrumbDemo,
    code: breadcrumbDemoCode,
  },
  'breadcrumb-as-link': {
    component: BreadcrumbAsLink,
    code: breadcrumbAsLinkCode,
  },
  'breadcrumb-slash-separator': {
    component: BreadcrumbSlashSeparator,
    code: breadcrumbSlashSeparatorCode,
  },
  'segmented-control-demo': {
    component: SegmentedControlDemo,
    code: segmentedControlDemoCode,
  },
  'segmented-control-rounded': {
    component: SegmentedControlRounded,
    code: segmentedControlRoundedCode,
  },
  'tab-menu-horizontal-demo': {
    component: TabMenuHorizontalDemo,
    code: tabMenuHorizontalDemoCode,
  },
  'tabs-demo': {
    component: TabsDemo,
    code: tabsDemoCode,
  },
  'v2-select-demo': {
    component: V2SelectDemo,
    code: v2SelectDemoCode,
  },
  'v2-switch-demo': {
    component: V2SwitchDemo,
    code: v2SwitchDemoCode,
  },
  'v2-checkbox-demo': {
    component: V2CheckboxDemo,
    code: v2CheckboxDemoCode,
  },
  'v2-radio-demo': {
    component: V2RadioDemo,
    code: v2RadioDemoCode,
  },
  'v2-slider-demo': {
    component: V2SliderDemo,
    code: v2SliderDemoCode,
  },
  'v2-input-demo': {
    component: V2InputDemo,
    code: v2InputDemoCode,
  },
  'v2-textarea-demo': {
    component: V2TextareaDemo,
    code: v2TextareaDemoCode,
  },
  'v2-tooltip-demo': {
    component: V2TooltipDemo,
    code: v2TooltipDemoCode,
  },
  'v2-popover-demo': {
    component: V2PopoverDemo,
    code: v2PopoverDemoCode,
  },
  'v2-dialog-demo': {
    component: V2DialogDemo,
    code: v2DialogDemoCode,
  },
  'v2-dropdown-demo': {
    component: V2DropdownDemo,
    code: v2DropdownDemoCode,
  },
  'v2-input-clear-demo': {
    component: V2InputClearDemo,
    code: v2InputClearDemoCode,
  },
  'v2-combobox-groups-demo': {
    component: V2ComboboxGroupsDemo,
    code: v2ComboboxGroupsDemoCode,
  },
  'v2-autocomplete-groups-demo': {
    component: V2AutocompleteGroupsDemo,
    code: v2AutocompleteGroupsDemoCode,
  },
  'v2-dropdown-options-demo': {
    component: V2DropdownOptionsDemo,
    code: v2DropdownOptionsDemoCode,
  },
  'v2-select-search-demo': {
    component: V2SelectSearchDemo,
    code: v2SelectSearchDemoCode,
  },
  'v2-checkbox-group-demo': {
    component: V2CheckboxGroupDemo,
    code: v2CheckboxGroupDemoCode,
  },
  'v2-drawer-demo': {
    component: V2DrawerDemo,
    code: v2DrawerDemoCode,
  },
  'v2-accordion-demo': {
    component: V2AccordionDemo,
    code: v2AccordionDemoCode,
  },
  'v2-button-demo': {
    component: V2ButtonDemo,
    code: v2ButtonDemoCode,
  },
  'v2-button-composition-demo': {
    component: V2ButtonCompositionDemo,
    code: v2ButtonCompositionDemoCode,
  },
  'v2-button-retry-demo': {
    component: V2ButtonRetryDemo,
    code: v2ButtonRetryDemoCode,
  },
  'v2-button-link-demo': {
    component: V2ButtonLinkDemo,
    code: v2ButtonLinkDemoCode,
  },
  'v2-button-full-width-demo': {
    component: V2ButtonFullWidthDemo,
    code: v2ButtonFullWidthDemoCode,
  },
  'v2-button-with-icon-demo': {
    component: V2ButtonWithIconDemo,
    code: v2ButtonWithIconDemoCode,
  },
  'v2-button-disabled-demo': {
    component: V2ButtonDisabledDemo,
    code: v2ButtonDisabledDemoCode,
  },
  'v2-button-size-demo': {
    component: V2ButtonSizeDemo,
    code: v2ButtonSizeDemoCode,
  },
  'v2-button-error-demo': {
    component: V2ButtonErrorDemo,
    code: v2ButtonErrorDemoCode,
  },
  'v2-button-neutral-demo': {
    component: V2ButtonNeutralDemo,
    code: v2ButtonNeutralDemoCode,
  },
  'v2-button-primary-demo': {
    component: V2ButtonPrimaryDemo,
    code: v2ButtonPrimaryDemoCode,
  },
  'v2-button-pending-demo': {
    component: V2ButtonPendingDemo,
    code: v2ButtonPendingDemoCode,
  },
  'v2-button-group-demo': {
    component: V2ButtonGroupDemo,
    code: v2ButtonGroupDemoCode,
  },
  'v2-segmented-control-demo': {
    component: V2SegmentedControlDemo,
    code: v2SegmentedControlDemoCode,
  },
  'v2-digit-input-demo': {
    component: V2DigitInputDemo,
    code: v2DigitInputDemoCode,
  },
  'v2-progress-bar-demo': {
    component: V2ProgressBarDemo,
    code: v2ProgressBarDemoCode,
  },
  'v2-pagination-demo': {
    component: V2PaginationDemo,
    code: v2PaginationDemoCode,
  },
  'v2-progress-circle-demo': {
    component: V2ProgressCircleDemo,
    code: v2ProgressCircleDemoCode,
  },
  'v2-avatar-demo': {
    component: V2AvatarDemo,
    code: v2AvatarDemoCode,
  },
  'v2-rating-demo': {
    component: V2RatingDemo,
    code: v2RatingDemoCode,
  },
  'v2-divider-demo': {
    component: V2DividerDemo,
    code: v2DividerDemoCode,
  },
  'v2-collapsible-demo': {
    component: V2CollapsibleDemo,
    code: v2CollapsibleDemoCode,
  },
  'v2-date-picker-demo': {
    component: V2DatePickerDemo,
    code: v2DatePickerDemoCode,
  },
  'v2-tree-demo': {
    component: V2TreeDemo,
    code: v2TreeDemoCode,
  },
  'v2-token-input-demo': { component: V2TokenInputDemo, code: v2TokenInputDemoCode },
  'v2-image-cropper-demo': { component: V2ImageCropperDemo, code: v2ImageCropperDemoCode },
  'v2-waterfall-demo': { component: V2WaterfallDemo, code: v2WaterfallDemoCode },
  'v2-trigger-menu-demo': { component: V2TriggerMenuDemo, code: v2TriggerMenuDemoCode },
  'v2-preferences-demo': {
    component: V2PreferencesDemo,
    code: v2PreferencesDemoCode,
  },
  'v2-carousel-demo': {
    component: V2CarouselDemo,
    code: v2CarouselDemoCode,
  },
  'v2-navigation-menu-demo': {
    component: V2NavigationMenuDemo,
    code: v2NavigationMenuDemoCode,
  },
  'v2-color-picker-demo': {
    component: V2ColorPickerDemo,
    code: v2ColorPickerDemoCode,
  },
  'v2-time-input-demo': {
    component: V2TimeInputDemo,
    code: v2TimeInputDemoCode,
  },
  'v2-date-input-demo': {
    component: V2DateInputDemo,
    code: v2DateInputDemoCode,
  },
  'v2-calendar-demo': {
    component: V2CalendarDemo,
    code: v2CalendarDemoCode,
  },
  'v2-toast-demo': {
    component: V2ToastDemo,
    code: v2ToastDemoCode,
  },
  'v2-file-input-demo': {
    component: V2FileInputDemo,
    code: v2FileInputDemoCode,
  },
  'v2-resizable-demo': {
    component: V2ResizableDemo,
    code: v2ResizableDemoCode,
  },
  'v2-timeline-demo': {
    component: V2TimelineDemo,
    code: v2TimelineDemoCode,
  },
  'v2-meter-demo': {
    component: V2MeterDemo,
    code: v2MeterDemoCode,
  },
  'v2-menubar-demo': {
    component: V2MenubarDemo,
    code: v2MenubarDemoCode,
  },
  'v2-hover-card-demo': {
    component: V2HoverCardDemo,
    code: v2HoverCardDemoCode,
  },
  'v2-command-demo': {
    component: V2CommandDemo,
    code: v2CommandDemoCode,
  },
  'v2-combobox-demo': {
    component: V2ComboboxDemo,
    code: v2ComboboxDemoCode,
  },
  'v2-autocomplete-demo': {
    component: V2AutocompleteDemo,
    code: v2AutocompleteDemoCode,
  },
  'v2-listbox-demo': {
    component: V2ListboxDemo,
    code: v2ListboxDemoCode,
  },
  'v2-alert-dialog-demo': {
    component: V2AlertDialogDemo,
    code: v2AlertDialogDemoCode,
  },
  'v2-toolbar-demo': {
    component: V2ToolbarDemo,
    code: v2ToolbarDemoCode,
  },
  'v2-scroll-area-demo': {
    component: V2ScrollAreaDemo,
    code: v2ScrollAreaDemoCode,
  },
  'v2-toggle-demo': {
    component: V2ToggleDemo,
    code: v2ToggleDemoCode,
  },
  'v2-password-input-demo': {
    component: V2PasswordInputDemo,
    code: v2PasswordInputDemoCode,
  },
  'v2-number-input-demo': {
    component: V2NumberInputDemo,
    code: v2NumberInputDemoCode,
  },
  'v2-field-demo': {
    component: V2FieldDemo,
    code: v2FieldDemoCode,
  },
  'v2-label-demo': {
    component: V2LabelDemo,
    code: v2LabelDemoCode,
  },
  'tab-menu-horizontal-overflowing': {
    component: TabMenuHorizontalOverflowing,
    code: tabMenuHorizontalOverflowingCode,
  },
  'tab-menu-vertical-demo': {
    component: TabMenuVerticalDemo,
    code: tabMenuVerticalDemoCode,
  },
  'tab-menu-vertical-with-heading': {
    component: TabMenuVerticalWithHeading,
    code: tabMenuVerticalWithHeadingCode,
  },
  'tab-menu-vertical-styled-container': {
    component: TabMenuVerticalStyledContainer,
    code: tabMenuVerticalStyledContainerCode,
  },
  'dot-stepper-demo': {
    component: DotStepperDemo,
    code: dotStepperDemoCode,
  },
  'dot-stepper-size': {
    component: DotStepperSize,
    code: dotStepperSizeCode,
  },
  'dot-stepper-with-radix-tabs': {
    component: DotStepperWithRadixTabs,
    code: dotStepperWithRadixTabsCode,
  },
  'horizontal-stepper-demo': {
    component: HorizontalStepperDemo,
    code: horizontalStepperDemoCode,
  },
  'horizontal-stepper-with-radix-tabs': {
    component: HorizontalStepperWithRadixTabs,
    code: horizontalStepperWithRadixTabsCode,
  },
  'pagination-demo': {
    component: PaginationDemo,
    code: paginationDemoCode,
  },
  'pagination-rounded': {
    component: PaginationRounded,
    code: paginationRoundedCode,
  },
  'pagination-group': {
    component: PaginationGroup,
    code: paginationGroupCode,
  },
  'pagination-as-link': {
    component: PaginationAsLink,
    code: paginationAsLinkCode,
  },
  'vertical-stepper-demo': {
    component: VerticalStepperDemo,
    code: verticalStepperDemoCode,
  },
  'vertical-stepper-with-radix-tabs': {
    component: VerticalStepperWithRadixTabs,
    code: verticalStepperWithRadixTabsCode,
  },
  'command-menu-demo': {
    component: CommandMenuDemo,
    code: commandMenuDemoCode,
  },
  'drawer-demo': {
    component: DrawerDemo,
    code: drawerDemoCode,
  },
  'drawer-basic': {
    component: DrawerBasic,
    code: drawerBasicCode,
  },
  'dropdown-demo': {
    component: DropdownDemo,
    code: dropdownDemoCode,
  },
  'dropdown-sub-menu': {
    component: DropdownSubMenu,
    code: dropdownSubMenuCode,
  },
  'modal-demo': {
    component: ModalDemo,
    code: modalDemoCode,
  },
  'modal-with-header': {
    component: ModalWithHeader,
    code: modalWithHeaderCode,
  },
  'popover-demo': {
    component: PopoverDemo,
    code: popoverDemoCode,
  },
  'popover-position': {
    component: PopoverPosition,
    code: popoverPositionCode,
  },
};
