import { StyleSheet } from "react-native"
import { spacing, radius, font, fontSize, fontWeight } from "./metrics"
import { getCardStyleSearch, getInnerCardStyle, getButtonStyle } from "./components"

export function getToastStyles(colors) {
    return StyleSheet.create({
        screen: {
            flex: 1,
            backgroundColor: colors.background,
            position: "relative",
        },
        page: {
            padding: spacing.md,
            gap: spacing.md,
            backgroundColor: colors.background,
            minHeight: "100%",
        },
        toastCard: {
            position: "absolute",
            top: spacing.md,
            right: spacing.md,
            width: 320,
            maxWidth: "82%",
            backgroundColor: colors.card,
            borderRadius: 10,
            borderWidth: 1,
            borderColor: colors.accent,
            paddingVertical: 10,
            paddingHorizontal: 12,
        },
        toastTitle: {
            fontFamily: font.title,
            color: colors.accent,
            fontSize: 16,
            marginBottom: 2,
        },
        toastQuest: {
            fontFamily: font.text,
            color: colors.textSecondary,
            fontSize: 14,
            marginBottom: 4,
        },
        toastText: {
            fontFamily: font.text,
            color: colors.textPrimary,
            fontSize: 12,
            lineHeight: 16,
        },
    })
}

export function getCharacterStyles(colors) {
    return StyleSheet.create({
        title: { 
            fontSize: 32, 
            fontWeight: 'bold', 
            fontFamily: font.title, 
            color: colors.accent, 
            textAlign: 'center', 
            marginBottom: 12,
            paddingVertical: 8,
        },
        text: {
            fontSize: 20, 
            fontWeight: 'bold', 
            fontFamily: font.text, 
            color: colors.textPrimary, 
            textAlign: 'center',
        },
        card: { 
            backgroundColor: colors.card, 
            borderWidth: 1,
            borderColor: colors.border,
            borderRadius: 12, 
            padding: 16, 
            marginBottom: 20, 
            alignItems: 'center' 
        },
        name: { 
            fontSize: 24, 
            fontWeight: 'bold', 
            fontFamily: font.text, 
            color: colors.textPrimary 
        },
        level: { 
            fontSize: 16, 
            fontFamily: font.text, 
            color: colors.accent, 
            marginBottom: 10 
        },
        xpBarBg: { 
            width: '100%', 
            height: 10, 
            backgroundColor: '#333', 
            borderRadius: 5, 
            overflow: 'hidden' 
        },
        xpBarFill: { 
            height: '100%', 
            backgroundColor: colors.accent, 
            borderRadius: 5 
        },
        xpText: { 
            fontFamily: font.text, 
            color: colors.textSecondary, 
            marginTop: 6, 
            fontSize: 13 
        },
        streakNumber: {
            fontFamily: font.title,
            color: colors.accent,
            fontSize: 40,
            fontWeight: 'bold',
            lineHeight: 46,
        },
        streakLabel: {
            fontFamily: font.text,
            color: colors.textPrimary,
            fontSize: 18,
            fontWeight: 'bold',
            marginBottom: 6,
        },
        streakText: {
            fontFamily: font.text,
            color: colors.textSecondary,
            fontSize: 14,
            textAlign: 'center',
        },
    })
}

export function getDailyQuestStyles(colors) {
    return StyleSheet.create({
        card: {
            backgroundColor: colors.card,
            borderRadius: 12,
            borderColor: colors.border,
            borderWidth: 1,
            padding: 16,
            marginBottom: 20,
        },
        heading: {
            fontSize: 20,
            fontWeight: 'bold',
            fontFamily: font.text,
            color: colors.textPrimary,
            marginBottom: 12,
        },
        activityRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 6,
        },
        activityText: {
            fontFamily: font.text,
            color: colors.textSecondary,
            marginBottom: 4,
        },
        sourceText: {
            fontFamily: font.text,
            color: colors.textSecondary,
            marginBottom: 10,
            fontSize: 12,
        },
        syncStatusText: {
            fontFamily: font.text,
            color: colors.accent,
            fontWeight: 'bold',
        },
        manualSection: {
            marginBottom: 10,
        },
        manualTitle: {
            fontFamily: font.text,
            color: colors.accent,
            marginBottom: 6,
        },
        input: {
            borderWidth: 1,
            borderColor: colors.border,
            borderRadius: 8,
            fontFamily: font.text,
            color: colors.textDisabled,
            paddingHorizontal: 10,
            paddingVertical: 7,
            marginBottom: 8,
        },
        questRow: {
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 12,
        },
        checkbox: {
            width: 22,
            height: 22,
            borderWidth: 2,
            borderColor: colors.accent,
            borderRadius: 4,
            marginRight: 12,
        },
        checked: {
            backgroundColor: colors.accent,
            justifyContent: 'center',
            alignItems: 'center',
        },
        checkmark: {
            width: 8,
            height: 8,
            borderRadius: 2,
            backgroundColor: colors.card,
        },
        questText: {
            fontSize: 16,
            fontFamily: font.text,
            color: colors.textSecondary,
        },
        doneText: {
            textDecorationLine: 'line-through',
            fontFamily: font.text,
            color: colors.textDisabled,
        },
        removeText: {
            color: colors.danger || "#ff6b6b",
            fontSize: 14,
            marginLeft: 12,
        },
    })
}

export function getCalendarTheme(colors) {
    return {
        calendarBackground: colors.card,
        backgroundColor: colors.card,
    
        monthTextColor: colors.accent,
        textMonthFontWeight: fontWeight.bold,
        textMonthFontSize: fontSize.xl,
    
        dayTextColor: colors.textPrimary,
        textDisabledColor: colors.textDisabled,
    
        todayTextColor: colors.accent,
        selectedDayBackgroundColor: colors.selectedDay,
        selectedDayTextColor: colors.selectedDayText,
    
        arrowColor: colors.accent,
        textSectionTitleColor: colors.textSecondary,
    
        textDayFontFamily: font.text,
        textMonthFontFamily: font.text,
        textDayHeaderFontFamily: font.text,
    }
}

export function getHistoryCalendarStyles(colors) {
    return StyleSheet.create({
        card: {
            ...getCardStyleSearch(colors),
            borderWidth: 1,
            borderColor: colors.border,
            backgroundColor: colors.card,
        },
        heading: {
            color: colors.accent,
            fontFamily: font.text,
            fontSize: fontSize.lg,
            fontWeight: fontWeight.bold,
            marginBottom: spacing.sm,
        },
    })
}

export function getHistoryDetailsStyles(colors) {
    return StyleSheet.create({
        card: {
            ...getCardStyleSearch(colors),
            borderWidth: 0,
        },
        heading: {
            fontSize: fontSize.xxl,
            fontWeight: fontWeight.bold,
            fontFamily: font.text,
            color: colors.accent,
            marginBottom: spacing.lg,
        },
        button: {
            alignSelf: "flex-start",
            borderWidth: 1,
            borderColor: colors.accent,
            borderRadius: 8,
            paddingHorizontal: 12,
            paddingVertical: 8,
            marginBottom: 12,
            backgroundColor: "transparent",   // 👈 important
        },
        buttonText: {
            fontFamily: font.text,
            color: colors.accent,             // gold text on dark background
            fontWeight: "bold",
        },
        emptyText: {
            color: colors.textSecondary,
            fontSize: fontSize.md,
            fontFamily: font.text,
        },
        entryCard: {
            ...getInnerCardStyle(colors),
            marginBottom: spacing.md,
        },
        entryTitle: {
            color: colors.textPrimary,
            fontSize: fontSize.lg,
            fontWeight: fontWeight.medium,
            fontFamily: font.text,
            marginLeft: spacing.sm,
        },
        dateText: {
            color: colors.textSecondary,
            fontSize: fontSize.sm,
            fontFamily: font.text,
            marginVertical: spacing.xs,
        },
        statusText: {
            marginLeft: spacing.sm,
            fontSize: fontSize.sm,
            fontWeight: fontWeight.medium,
            fontFamily: font.text,
        },
        rewardText: {
            color: colors.accent,
            marginLeft: spacing.sm,
            fontSize: fontSize.sm,
            fontFamily: font.text,
        },
        row: {
            flexDirection: "row",
            alignItems: "center",
            marginTop: spacing.sm,
        },
        metaLabel: {
            color: colors.accent,
            fontSize: fontSize.sm,
            fontWeight: fontWeight.bold,
            fontFamily: font.text,
            minWidth: 48,
        },
    })
}

export function getHistoryStyles(colors) {
    return StyleSheet.create({
        screen: {
            backgroundColor: colors.background,
        },
        page: {
            padding: spacing.md,
            gap: spacing.md,
            backgroundColor: colors.background,
            minHeight: "100%",
        },
    })
}

export function getInventoryDetailsStyles(colors) {
    return StyleSheet.create({
        container: {
            backgroundColor: colors.background,
            padding: 12,
        },
        detailsBox: {
            backgroundColor: colors.card,
            borderRadius: 14,
            padding: 14,
            borderWidth: 1,
            borderColor: colors.border,
            height: 200
        },
        detailsTop: {
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 8,
        },
        detailsIcon: {
            fontSize: 26,
            marginRight: 10,
        },
        detailsTextWrap: {
            flex: 1,
        },
        detailsName: {
            color: colors.textPrimary,
            fontSize: 15,
            fontWeight: '700',
            fontFamily: font.text,
        },
        detailsRarity: {
            color: colors.accent,
            fontSize: 12,
            marginTop: 2,
            fontFamily: font.text,
        },
        detailsDescription: {
            color: colors.textSecondary,
            fontSize: 12,
            lineHeight: 18,
            fontFamily: font.text,
        },
        useButton: {
            backgroundColor: colors.primary,
            borderRadius: 10,
            borderWidth: 1,
            borderColor: colors.border,
            paddingVertical: 10,
            paddingHorizontal: 14,
            alignItems: "center",
            marginTop: 14,
        },
        useButtonText: {
            color: colors.textOnPrimary || "#ffffff",
            fontSize: 14,
            fontWeight: "700",
            fontFamily: font.text,
        },
    })
}

export function getInventoryStyles(colors) {
    return StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: colors.background,
            padding: 12,
        },
        header: {
            marginBottom: 10,
            marginTop: 10
        },
        title: {
            color: colors.textPrimary,
            fontSize: 36,
            fontWeight: '700',
            fontFamily: font.title,
        },
        listContainer: {
            flex:1,
            paddingBottom: 8,
            backgroundColor: colors.card,
        },
        listWrapper: {
            height: '100%', 
        },
        items: {
            flexDirection: 'row',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
        },
        itemCard: {
            width: '48%',
            backgroundColor: colors.card,
            borderRadius: 12,
            padding: 12,
            marginBottom: 10,
            borderWidth: 1,
            borderColor: colors.border,
        },
        selectedCard: {
            borderColor: colors.border,
            backgroundColor: colors.card,
        },
        itemIcon: {
            fontSize: 22,
            marginBottom: 8,
        },
        itemName: {
            color: colors.textPrimary,
            fontSize: 13,
            fontWeight: '600',
            fontFamily: font.text,
        },
        itemType: {
            color: '#94A3B8',
            fontSize: 11,
            marginTop: 4,
            fontFamily: font.text,
        },
    })
}

export function getProfileStyles(colors) {
    return StyleSheet.create({
        container: {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            padding: 20,
            backgroundColor: colors.background,
        },
        welcome: {
            fontSize: 24,
            fontWeight: 'bold',
            color: colors.textPrimary,
            marginBottom: 40,
        },
        logoutButton: {
            backgroundColor: '#ff4444',
            paddingHorizontal: 24,
            paddingVertical: 12,
            borderRadius: 8,
        },
        logoutText: {
            color: 'white',
            fontSize: 18,
            fontWeight: '600',
        },
    })
}

export function getSearchFormStyles(colors) {
    return StyleSheet.create({
        container: {
            flex: 1,
        },
        input: {
            ...getCardStyleSearch(colors),
            height: 40,
            margin: 12,
            borderWidth: 1,
            padding: 10,
            borderColor: colors.accent,
            color: colors.textSecondary,
            fontFamily: font.text,
        },
        modalOverlay: {
            flex: 1,
            justifyContent: "center",
            padding: 20,
            backgroundColor: "rgba(0, 0, 0, 0.45)",
        },
        modalCard: {
            borderRadius: 16,
            padding: 20,
            backgroundColor: colors.card,
            borderWidth: 1,
            borderColor: colors.border,
            maxHeight: "85%",
        },
        modalHeader: {
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 14,
        },
        modalBody: {
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 14,
        },
        modalTitle: {
            fontFamily: font.title,
            fontSize: 30,
            color: colors.textPrimary,
        },
        modalDescription: {
            fontFamily: font.text,
            fontSize: 18,
            color: colors.textSecondary,
        },
        closeButton: {
            width: 36,
            height: 36,
            borderRadius: 10,
            borderWidth: 1,
            borderColor: colors.border,
            backgroundColor: colors.background,
            justifyContent: "center",
            alignItems: "center",
        },
        closeButtonText: {
            fontFamily: font.text,
            fontSize: 18,
            color: colors.textSecondary,
        },
        buttonShape: {
            borderRadius: 10,
            borderWidth: 1,
            borderColor: colors.border,
            backgroundColor: colors.cardInner,
            paddingVertical: 14,
            paddingHorizontal: 16,
            alignItems: "center",
        },
        buttonText: {
            fontFamily: font.text,
            fontSize: 18,
            color: colors.textPrimary,
        },
    })
}

export function getSearchResultsStyles(colors) {
    return StyleSheet.create({
        container: {
            ...getCardStyleSearch(colors),
            padding: 8,
            margin: 10,
            backgroundColor: colors.card,
        },
        box: {
            ...getCardStyleSearch(colors),
            flex: 1,
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            padding: 10,
            margin: 10,
            borderColor: colors.accent,
            backgroundColor: colors.cardInner,
        },
        title: {
            color: colors.textPrimary,
            fontFamily: font.text,
            fontSize: 20,
        },
        text: {
            color: colors.textSecondary,
            fontFamily: font.text,
        },
        buttonText: {
            color: colors.textContrast,
            fontFamily: font.text,
        },
        button: {
            ...getButtonStyle(colors),
            padding: 10,
            borderRadius: 8,
            alignItems: "center",
            justifyContent: "right",
        },
    })
}

export function getSignInUpStyles(colors) {
    return StyleSheet.create({
        container: {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            padding: 20,
            backgroundColor: colors.background,
        },
        title: {
            fontSize: 32,
            fontWeight: 'bold',
            color: colors.textPrimary,
            marginBottom: 10,
            fontFamily: font.text,
        },
        subtitle: {
            fontSize: 20,
            color: colors.textPrimary,
            marginBottom: 30,
        },
        input: {
            borderWidth: 1,
            borderColor: colors.border,
            padding: 15,
            borderRadius: 8,
            fontSize: 16,
            color: colors.textPrimary,
            width: '80%',
            marginBottom: 15,
            backgroundColor: colors.cardInner,
        },
        button: {
            backgroundColor: '#4285f4',
            paddingHorizontal: 32,
            paddingVertical: 16,
            borderRadius: 8,
            minWidth: 250,
            alignItems: 'center',
            marginBottom: 20,
        },
        buttonDisabled: {
            backgroundColor: colors.textDisabled,
            opacity: 0.6,
        },
        buttonText: {
            color: colors.textContrast,
            fontSize: 18,
            fontWeight: '600',
        },
        toggleText: {
            color: colors.textSecondary,
            fontSize: 16,
            textDecorationLine: 'underline',
        },
        errorText:{
            color: 'red',
            fontSize: 16,
            textDecorationLine: 'underline',
        },
        passwordErrorText: {
            color: '#ff6b6b',
            fontSize: 12,
            marginTop: -10,
            marginBottom: 10,
            width: '80%',
        },
    })
}

export function getSuspenseStyles(colors) {
    return StyleSheet.create({
        image: {
            height: 50,
            width: 50,
        },
        text: {
            fontFamily: font.text,
            fontSize: 18,
            color: colors.textPrimary,
            margin: 10,
        }
    })
}
