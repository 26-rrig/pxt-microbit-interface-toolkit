/**
 * Helpers for starting and checking the Bluetooth monitoring services.
 */
//% weight=90 color=#2673c8 icon="\uf1e0" block="Monitor services"
namespace monitorServices {
    export enum Service {
        //% block="Accelerometer"
        Accelerometer,
        //% block="Buttons"
        Buttons,
        //% block="I/O pins"
        IOPins,
        //% block="LEDs"
        LEDs,
        //% block="Temperature"
        Temperature
    }

    let startedServices = 0
    /**
     * Starts one Bluetooth monitoring service. Services are only started once by this helper.
     * The Bluetooth API does not provide a matching stop operation.
     */
    //% blockId=monitorServices_startService block="start monitoring service %service"
    //% weight=100 blockGap=8
    export function startService(service: Service): void {
        let serviceBit = 1 << service
        if (service < Service.Accelerometer || service > Service.Temperature ||
            (startedServices & serviceBit) != 0)
            return

        switch (service) {
            case Service.Accelerometer:
                bluetooth.startAccelerometerService()
                break
            case Service.Buttons:
                bluetooth.startButtonService()
                break
            case Service.IOPins:
                bluetooth.startIOPinService()
                break
            case Service.LEDs:
                bluetooth.startLEDService()
                break
            case Service.Temperature:
                bluetooth.startTemperatureService()
                break
        }
        startedServices |= serviceBit
    }

    /**
     * Starts all five Bluetooth monitoring services.
     */
    //% blockId=monitorServices_startAllServices block="start all monitoring services"
    //% weight=99 blockGap=8
    export function startAllServices(): void {
        startService(Service.Accelerometer)
        startService(Service.Buttons)
        startService(Service.IOPins)
        startService(Service.LEDs)
        startService(Service.Temperature)
    }

    /**
     * Reports whether this extension has started the selected service.
     */
    //% blockId=monitorServices_isServiceStarted block="monitoring service %service started"
    //% weight=80 blockGap=8
    export function isServiceStarted(service: Service): boolean {
        if (service < Service.Accelerometer || service > Service.Temperature)
            return false
        return (startedServices & (1 << service)) != 0
    }

    /**
     * Returns how many services this extension has started.
     */
    //% blockId=monitorServices_startedServiceCount block="number of monitoring services started"
    //% weight=79 blockGap=8
    export function startedServiceCount(): number {
        let count = 0
        if (isServiceStarted(Service.Accelerometer))
            count++
        if (isServiceStarted(Service.Buttons))
            count++
        if (isServiceStarted(Service.IOPins))
            count++
        if (isServiceStarted(Service.LEDs))
            count++
        if (isServiceStarted(Service.Temperature))
            count++
        return count
    }

    /**
     * Returns a comma-separated list of services this extension has started.
     */
    //% blockId=monitorServices_startedServiceNames block="names of monitoring services started"
    //% weight=78 blockGap=8
    export function startedServiceNames(): string {
        let names = ""
        names = appendServiceName(names, Service.Accelerometer, "Accelerometer")
        names = appendServiceName(names, Service.Buttons, "Buttons")
        names = appendServiceName(names, Service.IOPins, "I/O pins")
        names = appendServiceName(names, Service.LEDs, "LEDs")
        names = appendServiceName(names, Service.Temperature, "Temperature")
        return names
    }

    function appendServiceName(names: string, service: Service, name: string): string {
        if (!isServiceStarted(service))
            return names
        if (names.length > 0)
            names += ", "
        return names + name
    }

    startAllServices()
}
